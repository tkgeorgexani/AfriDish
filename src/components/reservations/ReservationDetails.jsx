import { X, Calendar, Clock, Users, Mail, Phone, MessageSquare } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const ReservationDetails = ({ reservation, onClose, onStatusChange }) => {
    if (!reservation) return null;

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-500',
            confirmed: 'bg-green-500',
            cancelled: 'bg-red-500',
            completed: 'bg-blue-500',
            'no-show': 'bg-gray-500'
        };
        return colors[status] || 'bg-gray-500';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center justify-between">
                        <span>Reservation Details</span>
                        <Badge className={`${getStatusColor(reservation.status)} text-white`}>
                            {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                        </Badge>
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Customer Information */}
                    <div>
                        <h3 className="font-semibold text-lg mb-3">Customer Information</h3>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-blue-600 font-semibold">
                                        {reservation.customerName?.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-medium">{reservation.customerName}</p>
                                    <p className="text-sm text-gray-500">Customer</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                                <div className="flex items-center gap-2 text-sm">
                                    <Mail className="h-4 w-4 text-gray-400" />
                                    <span>{reservation.customerEmail}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Phone className="h-4 w-4 text-gray-400" />
                                    <span>{reservation.customerPhone}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Separator />

                    {/* Reservation Details */}
                    <div>
                        <h3 className="font-semibold text-lg mb-3">Reservation Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Calendar className="h-5 w-5 text-blue-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Date</p>
                                    <p className="font-medium">{formatDate(reservation.date)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Clock className="h-5 w-5 text-blue-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Time</p>
                                    <p className="font-medium">{reservation.time}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Users className="h-5 w-5 text-blue-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Guests</p>
                                    <p className="font-medium">{reservation.guests} people</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Special Requests */}
                    {reservation.specialRequests && (
                        <>
                            <Separator />
                            <div>
                                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                                    <MessageSquare className="h-5 w-5" />
                                    Special Requests
                                </h3>
                                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                                    {reservation.specialRequests}
                                </p>
                            </div>
                        </>
                    )}

                    {/* Payment Method */}
                    {reservation.paymentMethod && (
                        <>
                            <Separator />
                            <div>
                                <h3 className="font-semibold text-lg mb-3">Payment Method</h3>
                                <p className="text-sm text-gray-700">
                                    {reservation.paymentMethod === 'pay-at-restaurant'
                                        ? 'Pay at Restaurant'
                                        : 'Paid Online'}
                                </p>
                            </div>
                        </>
                    )}

                    {/* Timestamps */}
                    <Separator />
                    <div className="text-xs text-gray-500 space-y-1">
                        {reservation.createdAt && (
                            <p>Created: {new Date(reservation.createdAt).toLocaleString()}</p>
                        )}
                        {reservation.updatedAt && (
                            <p>Last Updated: {new Date(reservation.updatedAt).toLocaleString()}</p>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4">
                        {reservation.status === 'pending' && (
                            <>
                                <Button
                                    onClick={() => {
                                        onStatusChange(reservation.id, 'confirmed');
                                        onClose();
                                    }}
                                    className="flex-1 bg-green-500 hover:bg-green-600"
                                >
                                    Confirm Reservation
                                </Button>
                                <Button
                                    onClick={() => {
                                        onStatusChange(reservation.id, 'cancelled');
                                        onClose();
                                    }}
                                    variant="outline"
                                    className="flex-1"
                                >
                                    Cancel Reservation
                                </Button>
                            </>
                        )}

                        {reservation.status === 'confirmed' && (
                            <>
                                <Button
                                    onClick={() => {
                                        onStatusChange(reservation.id, 'completed');
                                        onClose();
                                    }}
                                    className="flex-1 bg-blue-500 hover:bg-blue-600"
                                >
                                    Mark as Completed
                                </Button>
                                <Button
                                    onClick={() => {
                                        onStatusChange(reservation.id, 'no-show');
                                        onClose();
                                    }}
                                    variant="outline"
                                    className="flex-1"
                                >
                                    Mark as No-Show
                                </Button>
                            </>
                        )}

                        {(reservation.status === 'completed' || reservation.status === 'cancelled' || reservation.status === 'no-show') && (
                            <Button
                                onClick={onClose}
                                variant="outline"
                                className="flex-1"
                            >
                                Close
                            </Button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ReservationDetails;
