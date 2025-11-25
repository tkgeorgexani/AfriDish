import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit3, 
  MessageSquare, 
  Phone, 
  Mail, 
  Calendar, 
  Star,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Clock,
  MapPin,
  Gift,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO, subDays } from 'date-fns';

const CustomerManagement = ({ businessData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [customers, setCustomers] = useState([
    {
      id: 'CUST-001',
      name: 'Alice Johnson',
      email: 'alice.j@email.com',
      phone: '+1 (555) 123-4567',
      joinDate: '2024-01-15T00:00:00Z',
      lastVisit: '2024-03-27T18:45:00Z',
      totalOrders: 12,
      totalSpent: 456.78,
      averageOrderValue: 38.07,
      status: 'active',
      type: 'regular',
      preferences: ['vegetarian', 'no-spicy'],
      notes: 'Prefers window seating, allergic to nuts',
      loyaltyPoints: 230,
      favoriteItems: ['Grilled Salmon', 'Caesar Salad'],
      address: '123 Main St, Downtown',
      birthday: '1985-06-15',
      rating: 4.8
    },
    {
      id: 'CUST-002',
      name: 'Bob Smith',
      email: 'bob.smith@email.com',
      phone: '+1 (555) 987-6543',
      joinDate: '2024-02-20T00:00:00Z',
      lastVisit: '2024-03-26T17:30:00Z',
      totalOrders: 8,
      totalSpent: 234.56,
      averageOrderValue: 29.32,
      status: 'active',
      type: 'new',
      preferences: ['gluten-free'],
      notes: 'Always orders takeout, very punctual',
      loyaltyPoints: 120,
      favoriteItems: ['Chocolate Cake', 'Coffee'],
      address: '456 Oak Ave, Midtown',
      birthday: '1990-12-03',
      rating: 4.5
    },
    {
      id: 'CUST-003',
      name: 'Carol Davis',
      email: 'carol.d@email.com',
      phone: '+1 (555) 456-7890',
      joinDate: '2023-11-10T00:00:00Z',
      lastVisit: '2024-03-20T19:15:00Z',
      totalOrders: 25,
      totalSpent: 892.34,
      averageOrderValue: 35.69,
      status: 'vip',
      type: 'vip',
      preferences: ['wine-pairing', 'chef-special'],
      notes: 'VIP customer, celebrates anniversary here annually',
      loyaltyPoints: 450,
      favoriteItems: ['Grilled Salmon', 'Wine Selection'],
      address: '789 Pine St, Uptown',
      birthday: '1978-04-22',
      rating: 4.9
    },
    {
      id: 'CUST-004',
      name: 'David Wilson',
      email: 'david.w@email.com',
      phone: '+1 (555) 321-0987',
      joinDate: '2024-03-01T00:00:00Z',
      lastVisit: '2024-03-15T16:20:00Z',
      totalOrders: 3,
      totalSpent: 87.45,
      averageOrderValue: 29.15,
      status: 'inactive',
      type: 'new',
      preferences: [],
      notes: 'New customer, hasn\'t visited in 2 weeks',
      loyaltyPoints: 45,
      favoriteItems: ['Craft Beer'],
      address: '321 Elm St, Suburbs',
      birthday: '1995-08-30',
      rating: 4.2
    }
  ]);

  const statusConfig = {
    active: { color: 'bg-green-100 text-green-800 border-green-200', label: 'Active' },
    inactive: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'Inactive' },
    vip: { color: 'bg-purple-100 text-purple-800 border-purple-200', label: 'VIP' },
    blocked: { color: 'bg-red-100 text-red-800 border-red-200', label: 'Blocked' }
  };

  const typeConfig = {
    new: { color: 'bg-blue-100 text-blue-800', label: 'New' },
    regular: { color: 'bg-gray-100 text-gray-800', label: 'Regular' },
    vip: { color: 'bg-purple-100 text-purple-800', label: 'VIP' }
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    const matchesFilter = filterType === 'all' || customer.status === filterType || customer.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const CustomerCard = ({ customer }) => {
    const statusInfo = statusConfig[customer.status];
    const typeInfo = typeConfig[customer.type];
    const daysSinceLastVisit = Math.floor((new Date() - parseISO(customer.lastVisit)) / (1000 * 60 * 60 * 24));

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-lg font-semibold text-blue-600">
                {customer.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
              <p className="text-sm text-gray-600">{customer.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${typeInfo.color}`}>
              {typeInfo.label}
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium border ${statusInfo.color}`}>
              {statusInfo.label}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Orders</p>
            <p className="text-lg font-semibold text-gray-900">{customer.totalOrders}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Spent</p>
            <p className="text-lg font-semibold text-green-600">${customer.totalSpent.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Avg. Order</p>
            <p className="text-lg font-semibold text-gray-900">${customer.averageOrderValue.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Rating</p>
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
              <span className="text-lg font-semibold text-gray-900">{customer.rating}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            <span>Last visit: {daysSinceLastVisit === 0 ? 'Today' : `${daysSinceLastVisit} days ago`}</span>
          </div>
          <div className="flex items-center">
            <Gift className="w-4 h-4 mr-1" />
            <span>{customer.loyaltyPoints} points</span>
          </div>
        </div>

        {customer.favoriteItems.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-2">Favorite Items</p>
            <div className="flex flex-wrap gap-1">
              {customer.favoriteItems.map((item, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Phone className="w-4 h-4" />
            <span>{customer.phone}</span>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setSelectedCustomer(customer)}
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
            <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  const CustomerModal = ({ customer, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Customer Profile</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Customer Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{customer.name}</h3>
                  <p className="text-gray-600">{customer.email}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${typeConfig[customer.type].color}`}>
                      {typeConfig[customer.type].label}
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${statusConfig[customer.status].color}`}>
                      {statusConfig[customer.status].label}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <p className="text-gray-900">{customer.phone}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
                  <p className="text-gray-900">{format(parseISO(customer.birthday), 'MMM dd, yyyy')}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Join Date</label>
                  <p className="text-gray-900">{format(parseISO(customer.joinDate), 'MMM dd, yyyy')}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Visit</label>
                  <p className="text-gray-900">{format(parseISO(customer.lastVisit), 'MMM dd, yyyy')}</p>
                </div>
              </div>

              {customer.address && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <p className="text-gray-900 flex items-center">
                    <MapPin className="w-4 h-4 mr-1 text-gray-500" />
                    {customer.address}
                  </p>
                </div>
              )}
            </div>

            {/* Preferences & Notes */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Preferences & Notes</h4>
              
              {customer.preferences.length > 0 && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Preferences</label>
                  <div className="flex flex-wrap gap-2">
                    {customer.preferences.map((pref, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm capitalize">
                        {pref.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {customer.notes && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <p className="text-gray-700 bg-white p-3 rounded border">{customer.notes}</p>
                </div>
              )}
            </div>

            {/* Favorite Items */}
            {customer.favoriteItems.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Favorite Items</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {customer.favoriteItems.map((item, index) => (
                    <div key={index} className="bg-white p-3 rounded border flex items-center justify-between">
                      <span className="text-gray-900">{item}</span>
                      <span className="text-sm text-gray-500">#{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Stats & Actions */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Orders</span>
                  <span className="text-lg font-semibold text-gray-900">{customer.totalOrders}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Spent</span>
                  <span className="text-lg font-semibold text-green-600">${customer.totalSpent.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Order</span>
                  <span className="text-lg font-semibold text-gray-900">${customer.averageOrderValue.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Loyalty Points</span>
                  <span className="text-lg font-semibold text-purple-600">{customer.loyaltyPoints}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Rating</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    <span className="text-lg font-semibold text-gray-900">{customer.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
                <button className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Send Email</span>
                </button>
                <button className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center space-x-2">
                  <Gift className="w-4 h-4" />
                  <span>Send Reward</span>
                </button>
                <button className="w-full px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Book Reservation</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            Edit Customer
          </button>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
          <p className="text-gray-600 mt-1">Manage customer relationships and data</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Customer</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-gray-900">{customers.length}</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12% this month
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold text-gray-900">
                {customers.filter(c => c.status === 'active').length}
              </p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +8% this month
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">VIP Customers</p>
              <p className="text-2xl font-bold text-gray-900">
                {customers.filter(c => c.type === 'vip').length}
              </p>
              <p className="text-xs text-purple-600 flex items-center mt-1">
                <Star className="w-3 h-3 mr-1 fill-current" />
                Premium tier
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Order Value</p>
              <p className="text-2xl font-bold text-gray-900">
                ${(customers.reduce((sum, c) => sum + c.averageOrderValue, 0) / customers.length).toFixed(2)}
              </p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +5.2% this month
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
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
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Customers</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="vip">VIP</option>
              <option value="new">New</option>
              <option value="regular">Regular</option>
            </select>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredCustomers.length} of {customers.length} customers
          </div>
        </div>
      </div>

      {/* Customers List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredCustomers.map(customer => (
            <CustomerCard key={customer.id} customer={customer} />
          ))}
        </AnimatePresence>
        
        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Users className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No customers found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <CustomerModal
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
        />
      )}
    </div>
  );
};

export default CustomerManagement;
