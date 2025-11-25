import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Calendar, Clock, Users, Phone, Mail, Filter, Search, Download, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import {
    getRestaurantReservations,
    updateReservationStatus,
    getReservationStats
} from '@/services/reservationService';
import ReservationCalendar from '@/components/reservations/ReservationCalendar';
import ReservationDetails from '@/components/reservations/ReservationDetails';
import ReservationStats from '@/components/reservations/ReservationStats';

const Reservations = () => {
    const [reservations, setReservations] = useState([]);
    const [filteredReservations, setFilteredReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState('today');
    const [selectedReservation, setSelectedReservation] = useState(null);
    const [showDetails, setShowDetails] = useState(false);
    const [stats, setStats] = useState(null);
    const [activeView, setActiveView] = useState('list');

    const accessToken = useSelector(state => state.auth.accessToken);
    const localId = useSelector(state => state.auth.localId);

    useEffect(() => {
        if (localId && accessToken) {
            fetchReservations();
            fetchStats();
        }
    }, [localId, accessToken, dateFilter]);

    useEffect(() => {
        filterReservations();
    }, [reservations, searchTerm, statusFilter, dateFilter]);

    const fetchReservations = async () => {
        try {
            setLoading(true);
            const filters = getDateFilterParams();
            const data = await getRestaurantReservations(localId, accessToken, filters);
            setReservations(data.data || []);
        } catch (error) {
            console.error('Error fetching reservations:', error);
            toast.error('Failed to load reservations');
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const dateRange = getDateFilterParams();
            const statsData = await getReservationStats(localId, accessToken, dateRange);
            setStats(statsData.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const getDateFilterParams = () => {
        const today = new Date();
        let startDate, endDate;

        switch (dateFilter) {
            case 'today':
                startDate = endDate = today.toISOString().split('T')[0];
                break;
            case 'tomorrow':
                const tomorrow = new Date(today);
                tomorrow.setDate(tomorrow.getDate() + 1);
                startDate = endDate = tomorrow.toISOString().split('T')[0];
                break;
            case 'week':
                startDate = today.toISOString().split('T')[0];
                const weekEnd = new Date(today);
                weekEnd.setDate(weekEnd.getDate() + 7);
                endDate = weekEnd.toISOString().split('T')[0];
                break;
            case 'month':
                startDate = today.toISOString().split('T')[0];
                const monthEnd = new Date(today);
                monthEnd.setMonth(monthEnd.getMonth() + 1);
                endDate = monthEnd.toISOString().split('T')[0];
                break;
            default:
                return {};
        }

        return { startDate, endDate };
    };

    const filterReservations = () => {
        let filtered = [...reservations];

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(res =>
                res.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                res.customerEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                res.customerPhone?.includes(searchTerm)
            );
        }

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter(res => res.status === statusFilter);
        }

        setFilteredReservations(filtered);
    };

    const handleStatusChange = async (reservationId, newStatus) => {
        try {
            await updateReservationStatus(reservationId, newStatus, accessToken);
            toast.success(`Reservation ${newStatus} successfully`);
            fetchReservations();
            fetchStats();
        } catch (error) {
            console.error('Error updating reservation:', error);
            toast.error('Failed to update reservation');
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: { color: 'bg-yellow-500', icon: AlertCircle, label: 'Pending' },
            confirmed: { color: 'bg-green-500', icon: CheckCircle, label: 'Confirmed' },
            cancelled: { color: 'bg-red-500', icon: XCircle, label: 'Cancelled' },
            completed: { color: 'bg-blue-500', icon: CheckCircle, label: 'Completed' },
            'no-show': { color: 'bg-gray-500', icon: XCircle, label: 'No Show' }
        };

        const config = statusConfig[status] || statusConfig.pending;
        const Icon = config.icon;

        return (
            <Badge className={`${config.color} text-white flex items-center gap-1`}>
                <Icon className="h-3 w-3" />
                {config.label}
            </Badge>
        );
    };

    const exportReservations = () => {
        // Convert reservations to CSV
        const headers = ['Date', 'Time', 'Name', 'Email', 'Phone', 'Guests', 'Status'];
        const csvData = filteredReservations.map(res => [
            res.date,
            res.time,
            res.customerName,
            res.customerEmail,
            res.customerPhone,
            res.guests,
            res.status
        ]);

        const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `reservations-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        toast.success('Reservations exported successfully');
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Reservations</h1>
                    <p className="text-gray-600 mt-1">Manage your restaurant reservations</p>
                </div>
                <Button
                    onClick={exportReservations}
                    variant="outline"
                    className="flex items-center gap-2"
                >
                    <Download className="h-4 w-4" />
                    Export
                </Button>
            </div>

            {/* Stats Cards */}
            {stats && <ReservationStats stats={stats} />}

            {/* View Toggle */}
            <Tabs value={activeView} onValueChange={setActiveView}>
                <TabsList className="grid w-full max-w-md grid-cols-2">
                    <TabsTrigger value="list">List View</TabsTrigger>
                    <TabsTrigger value="calendar">Calendar View</TabsTrigger>
                </TabsList>

                <TabsContent value="list" className="space-y-4">
                    {/* Filters */}
                    <Card>
                        <CardContent className="pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search by name, email, or phone..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>

                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Filter by status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Statuses</SelectItem>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="confirmed">Confirmed</SelectItem>
                                        <SelectItem value="cancelled">Cancelled</SelectItem>
                                        <SelectItem value="completed">Completed</SelectItem>
                                        <SelectItem value="no-show">No Show</SelectItem>
                                    </SelectContent>
                                </Select>

                                <Select value={dateFilter} onValueChange={setDateFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Filter by date" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="today">Today</SelectItem>
                                        <SelectItem value="tomorrow">Tomorrow</SelectItem>
                                        <SelectItem value="week">This Week</SelectItem>
                                        <SelectItem value="month">This Month</SelectItem>
                                        <SelectItem value="all">All Dates</SelectItem>
                                    </SelectContent>
                                </Select>

                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSearchTerm('');
                                        setStatusFilter('all');
                                        setDateFilter('today');
                                    }}
                                >
                                    Clear Filters
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Reservations List */}
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                Reservations ({filteredReservations.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <div className="text-center py-8">
                                    <p className="text-gray-500">Loading reservations...</p>
                                </div>
                            ) : filteredReservations.length === 0 ? (
                                <div className="text-center py-8">
                                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                    <p className="text-gray-500">No reservations found</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {filteredReservations.map((reservation) => (
                                        <div
                                            key={reservation.id}
                                            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                                            onClick={() => {
                                                setSelectedReservation(reservation);
                                                setShowDetails(true);
                                            }}
                                        >
                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="font-semibold text-lg">{reservation.customerName}</h3>
                                                        {getStatusBadge(reservation.status)}
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                                                        <div className="flex items-center gap-2">
                                                            <Calendar className="h-4 w-4" />
                                                            <span>{new Date(reservation.date).toLocaleDateString()}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Clock className="h-4 w-4" />
                                                            <span>{reservation.time}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Users className="h-4 w-4" />
                                                            <span>{reservation.guests} guests</span>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mt-2">
                                                        <div className="flex items-center gap-2">
                                                            <Mail className="h-4 w-4" />
                                                            <span>{reservation.customerEmail}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Phone className="h-4 w-4" />
                                                            <span>{reservation.customerPhone}</span>
                                                        </div>
                                                    </div>

                                                    {reservation.specialRequests && (
                                                        <p className="text-sm text-gray-500 mt-2 italic">
                                                            Note: {reservation.specialRequests}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="flex flex-col gap-2">
                                                    {reservation.status === 'pending' && (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleStatusChange(reservation.id, 'confirmed');
                                                                }}
                                                                className="bg-green-500 hover:bg-green-600"
                                                            >
                                                                Confirm
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleStatusChange(reservation.id, 'cancelled');
                                                                }}
                                                            >
                                                                Cancel
                                                            </Button>
                                                        </>
                                                    )}
                                                    {reservation.status === 'confirmed' && (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleStatusChange(reservation.id, 'completed');
                                                                }}
                                                                className="bg-blue-500 hover:bg-blue-600"
                                                            >
                                                                Complete
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleStatusChange(reservation.id, 'no-show');
                                                                }}
                                                            >
                                                                No Show
                                                            </Button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="calendar">
                    <ReservationCalendar
                        reservations={filteredReservations}
                        onReservationClick={(reservation) => {
                            setSelectedReservation(reservation);
                            setShowDetails(true);
                        }}
                    />
                </TabsContent>
            </Tabs>

            {/* Reservation Details Modal */}
            {showDetails && selectedReservation && (
                <ReservationDetails
                    reservation={selectedReservation}
                    onClose={() => {
                        setShowDetails(false);
                        setSelectedReservation(null);
                    }}
                    onStatusChange={handleStatusChange}
                />
            )}
        </div>
    );
};

export default Reservations;
