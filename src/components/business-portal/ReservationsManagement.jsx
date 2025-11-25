import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Filter, 
  Search, 
  Plus,
  Check,
  X,
  AlertCircle,
  Eye,
  Edit3,
  MessageSquare,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, parseISO } from 'date-fns';

const ReservationsManagement = ({ businessData }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('list'); // 'list', 'calendar', 'table'
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReservation, setSelectedReservation] = useState(null);

  const [reservations, setReservations] = useState([
    {
      id: 1,
      customerName: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      date: '2024-03-27',
      time: '19:00',
      partySize: 4,
      status: 'confirmed',
      tableNumber: 'T-12',
      specialRequests: 'Birthday celebration, need high chair',
      createdAt: '2024-03-25T10:30:00Z',
      notes: 'Regular customer, prefers window seating'
    },
    {
      id: 2,
      customerName: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 987-6543',
      date: '2024-03-27',
      time: '20:30',
      partySize: 2,
      status: 'pending',
      tableNumber: null,
      specialRequests: 'Vegetarian options needed',
      createdAt: '2024-03-26T14:15:00Z',
      notes: ''
    },
    {
      id: 3,
      customerName: 'Michael Brown',
      email: 'mike.brown@email.com',
      phone: '+1 (555) 456-7890',
      date: '2024-03-28',
      time: '18:00',
      partySize: 6,
      status: 'confirmed',
      tableNumber: 'T-08',
      specialRequests: 'Business dinner, quiet area preferred',
      createdAt: '2024-03-26T09:45:00Z',
      notes: 'Corporate account'
    },
    {
      id: 4,
      customerName: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+1 (555) 321-0987',
      date: '2024-03-26',
      time: '19:30',
      partySize: 3,
      status: 'cancelled',
      tableNumber: null,
      specialRequests: '',
      createdAt: '2024-03-24T16:20:00Z',
      notes: 'Cancelled due to illness'
    }
  ]);

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
    completed: 'bg-blue-100 text-blue-800 border-blue-200'
  };

  const statusIcons = {
    pending: AlertCircle,
    confirmed: Check,
    cancelled: X,
    completed: Check
  };

  const filteredReservations = reservations.filter(reservation => {
    const matchesSearch = reservation.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter;
    const matchesDate = viewMode === 'calendar' ? 
      isSameDay(parseISO(reservation.date), selectedDate) : true;
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const updateReservationStatus = (id, newStatus) => {
    setReservations(reservations.map(reservation =>
      reservation.id === id ? { ...reservation, status: newStatus } : reservation
    ));
  };

  const getWeekDays = (date) => {
    const start = startOfWeek(date, { weekStartsOn: 1 });
    const end = endOfWeek(date, { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  };

  const getReservationsForDate = (date) => {
    return reservations.filter(reservation => 
      isSameDay(parseISO(reservation.date), date)
    );
  };

  const ReservationCard = ({ reservation }) => {
    const StatusIcon = statusIcons[reservation.status];
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{reservation.customerName}</h3>
              <p className="text-sm text-gray-600">{reservation.email}</p>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[reservation.status]}`}>
            <StatusIcon className="w-3 h-3 inline mr-1" />
            {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2" />
            {format(parseISO(reservation.date), 'MMM dd, yyyy')}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            {reservation.time}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-2" />
            {reservation.partySize} guests
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2" />
            {reservation.tableNumber || 'Not assigned'}
          </div>
        </div>

        {reservation.specialRequests && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Special Requests:</strong> {reservation.specialRequests}
            </p>
          </div>
        )}

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Phone className="w-4 h-4" />
            <span>{reservation.phone}</span>
          </div>
          
          <div className="flex space-x-2">
            {reservation.status === 'pending' && (
              <>
                <button
                  onClick={() => updateReservationStatus(reservation.id, 'confirmed')}
                  className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                >
                  Confirm
                </button>
                <button
                  onClick={() => updateReservationStatus(reservation.id, 'cancelled')}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                >
                  Cancel
                </button>
              </>
            )}
            <button
              onClick={() => setSelectedReservation(reservation)}
              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
              <Edit3 className="w-4 h-4" />
            </button>
            <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
              <MessageSquare className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  const CalendarView = () => {
    const weekDays = getWeekDays(selectedDate);
    
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {format(selectedDate, 'MMMM yyyy')}
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setSelectedDate(addDays(selectedDate, -7))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedDate(new Date())}
              className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
            >
              Today
            </button>
            <button
              onClick={() => setSelectedDate(addDays(selectedDate, 7))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 pb-2">
              {day}
            </div>
          ))}
          
          {weekDays.map(day => {
            const dayReservations = getReservationsForDate(day);
            const isSelected = isSameDay(day, selectedDate);
            
            return (
              <div
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`min-h-[120px] p-2 border rounded-lg cursor-pointer transition-colors ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`text-sm font-medium mb-2 ${
                  isSelected ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  {format(day, 'd')}
                </div>
                
                <div className="space-y-1">
                  {dayReservations.slice(0, 3).map(reservation => (
                    <div
                      key={reservation.id}
                      className={`text-xs p-1 rounded truncate ${statusColors[reservation.status]}`}
                    >
                      {reservation.time} - {reservation.customerName}
                    </div>
                  ))}
                  {dayReservations.length > 3 && (
                    <div className="text-xs text-gray-500">
                      +{dayReservations.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const ReservationModal = ({ reservation, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Reservation Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
              <p className="text-gray-900">{reservation.customerName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <p className="text-gray-900">{reservation.email}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <p className="text-gray-900">{reservation.phone}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${statusColors[reservation.status]}`}>
                {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
              <p className="text-gray-900">
                {format(parseISO(reservation.date), 'EEEE, MMMM dd, yyyy')} at {reservation.time}
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Party Size</label>
              <p className="text-gray-900">{reservation.partySize} guests</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Table</label>
              <p className="text-gray-900">{reservation.tableNumber || 'Not assigned'}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Created</label>
              <p className="text-gray-900">{format(parseISO(reservation.createdAt), 'MMM dd, yyyy HH:mm')}</p>
            </div>
          </div>
        </div>

        {reservation.specialRequests && (
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-gray-700">{reservation.specialRequests}</p>
            </div>
          </div>
        )}

        {reservation.notes && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-gray-700">{reservation.notes}</p>
            </div>
          </div>
        )}

        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          {reservation.status === 'pending' && (
            <>
              <button
                onClick={() => {
                  updateReservationStatus(reservation.id, 'confirmed');
                  onClose();
                }}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Confirm
              </button>
              <button
                onClick={() => {
                  updateReservationStatus(reservation.id, 'cancelled');
                  onClose();
                }}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reservations Management</h1>
          <p className="text-gray-600 mt-1">Manage bookings and table availability</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              List
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'calendar' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Calendar
            </button>
          </div>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>New Reservation</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reservations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>Total: {reservations.length}</span>
            <span>Pending: {reservations.filter(r => r.status === 'pending').length}</span>
            <span>Confirmed: {reservations.filter(r => r.status === 'confirmed').length}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'calendar' ? (
        <div className="space-y-6">
          <CalendarView />
          {isSameDay(selectedDate, new Date()) && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Today's Reservations ({getReservationsForDate(selectedDate).length})
              </h3>
              <div className="space-y-4">
                {getReservationsForDate(selectedDate).map(reservation => (
                  <ReservationCard key={reservation.id} reservation={reservation} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {filteredReservations.map(reservation => (
              <ReservationCard key={reservation.id} reservation={reservation} />
            ))}
          </AnimatePresence>
          
          {filteredReservations.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Calendar className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reservations found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      )}

      {/* Reservation Detail Modal */}
      {selectedReservation && (
        <ReservationModal
          reservation={selectedReservation}
          onClose={() => setSelectedReservation(null)}
        />
      )}
    </div>
  );
};

export default ReservationsManagement;
