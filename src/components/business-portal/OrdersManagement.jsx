import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Clock, 
  DollarSign, 
  User, 
  MapPin, 
  Phone, 
  Search, 
  Filter,
  Eye,
  Check,
  X,
  AlertTriangle,
  Truck,
  ChefHat,
  Bell,
  RefreshCw,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO } from 'date-fns';

const OrdersManagement = ({ businessData }) => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      customerName: 'Alice Johnson',
      customerPhone: '+1 (555) 123-4567',
      customerEmail: 'alice.j@email.com',
      orderType: 'delivery',
      status: 'preparing',
      items: [
        { name: 'Grilled Salmon', quantity: 2, price: 24.99, notes: 'Medium rare' },
        { name: 'Caesar Salad', quantity: 1, price: 12.99, notes: 'Extra dressing' },
        { name: 'Craft Beer', quantity: 2, price: 6.99, notes: '' }
      ],
      subtotal: 76.96,
      tax: 7.70,
      deliveryFee: 3.99,
      total: 88.65,
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card',
      orderTime: '2024-03-27T18:30:00Z',
      estimatedTime: '2024-03-27T19:15:00Z',
      deliveryAddress: '123 Main St, Apt 4B, Downtown',
      specialInstructions: 'Ring doorbell twice, leave at door if no answer'
    },
    {
      id: 'ORD-002',
      customerName: 'Bob Smith',
      customerPhone: '+1 (555) 987-6543',
      customerEmail: 'bob.smith@email.com',
      orderType: 'pickup',
      status: 'ready',
      items: [
        { name: 'Chocolate Lava Cake', quantity: 1, price: 8.99, notes: 'Extra ice cream' },
        { name: 'Coffee', quantity: 2, price: 3.99, notes: 'One decaf' }
      ],
      subtotal: 16.97,
      tax: 1.70,
      deliveryFee: 0,
      total: 18.67,
      paymentStatus: 'paid',
      paymentMethod: 'Cash',
      orderTime: '2024-03-27T17:45:00Z',
      estimatedTime: '2024-03-27T18:30:00Z',
      deliveryAddress: null,
      specialInstructions: 'Customer will pick up at counter'
    },
    {
      id: 'ORD-003',
      customerName: 'Carol Davis',
      customerPhone: '+1 (555) 456-7890',
      customerEmail: 'carol.d@email.com',
      orderType: 'delivery',
      status: 'pending',
      items: [
        { name: 'Grilled Salmon', quantity: 1, price: 24.99, notes: '' },
        { name: 'Caesar Salad', quantity: 2, price: 12.99, notes: 'No croutons' }
      ],
      subtotal: 50.97,
      tax: 5.10,
      deliveryFee: 3.99,
      total: 60.06,
      paymentStatus: 'pending',
      paymentMethod: 'Airtel Money',
      orderTime: '2024-03-27T19:00:00Z',
      estimatedTime: '2024-03-27T19:45:00Z',
      deliveryAddress: '456 Oak Ave, Suite 12, Midtown',
      specialInstructions: 'Call when arriving'
    },
    {
      id: 'ORD-004',
      customerName: 'David Wilson',
      customerPhone: '+1 (555) 321-0987',
      customerEmail: 'david.w@email.com',
      orderType: 'pickup',
      status: 'completed',
      items: [
        { name: 'Craft Beer Selection', quantity: 4, price: 6.99, notes: 'Mixed selection' }
      ],
      subtotal: 27.96,
      tax: 2.80,
      deliveryFee: 0,
      total: 30.76,
      paymentStatus: 'paid',
      paymentMethod: 'TNM Mpamba',
      orderTime: '2024-03-27T16:30:00Z',
      estimatedTime: '2024-03-27T17:00:00Z',
      deliveryAddress: null,
      specialInstructions: ''
    }
  ]);

  const statusConfig = {
    pending: {
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      icon: Clock,
      label: 'Pending'
    },
    preparing: {
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: ChefHat,
      label: 'Preparing'
    },
    ready: {
      color: 'bg-green-100 text-green-800 border-green-200',
      icon: Check,
      label: 'Ready'
    },
    completed: {
      color: 'bg-gray-100 text-gray-800 border-gray-200',
      icon: Check,
      label: 'Completed'
    },
    cancelled: {
      color: 'bg-red-100 text-red-800 border-red-200',
      icon: X,
      label: 'Cancelled'
    }
  };

  const paymentStatusConfig = {
    paid: { color: 'text-green-600', label: 'Paid' },
    pending: { color: 'text-yellow-600', label: 'Pending' },
    failed: { color: 'text-red-600', label: 'Failed' }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerPhone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusActions = (order) => {
    const actions = [];
    
    switch (order.status) {
      case 'pending':
        if (order.paymentStatus === 'paid') {
          actions.push({
            label: 'Start Preparing',
            action: () => updateOrderStatus(order.id, 'preparing'),
            className: 'bg-blue-500 hover:bg-blue-600 text-white'
          });
        }
        actions.push({
          label: 'Cancel',
          action: () => updateOrderStatus(order.id, 'cancelled'),
          className: 'bg-red-500 hover:bg-red-600 text-white'
        });
        break;
      case 'preparing':
        actions.push({
          label: 'Mark Ready',
          action: () => updateOrderStatus(order.id, 'ready'),
          className: 'bg-green-500 hover:bg-green-600 text-white'
        });
        break;
      case 'ready':
        actions.push({
          label: 'Complete',
          action: () => updateOrderStatus(order.id, 'completed'),
          className: 'bg-gray-500 hover:bg-gray-600 text-white'
        });
        break;
    }
    
    return actions;
  };

  const OrderCard = ({ order }) => {
    const statusInfo = statusConfig[order.status];
    const StatusIcon = statusInfo.icon;
    const paymentInfo = paymentStatusConfig[order.paymentStatus];
    const actions = getStatusActions(order);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Order {order.id}</h3>
              <p className="text-sm text-gray-600">{order.customerName}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`px-3 py-1 rounded-full text-xs font-medium border ${statusInfo.color}`}>
              <StatusIcon className="w-3 h-3 inline mr-1" />
              {statusInfo.label}
            </div>
            <div className={`text-xs font-medium ${paymentInfo.color}`}>
              {paymentInfo.label}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            {format(parseISO(order.orderTime), 'HH:mm')}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="w-4 h-4 mr-2" />
            ${order.total.toFixed(2)}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            {order.orderType === 'delivery' ? <Truck className="w-4 h-4 mr-2" /> : <User className="w-4 h-4 mr-2" />}
            {order.orderType === 'delivery' ? 'Delivery' : 'Pickup'}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="w-4 h-4 mr-2" />
            {order.customerPhone}
          </div>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Items ({order.items.length})</h4>
          <div className="space-y-1">
            {order.items.slice(0, 2).map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {item.quantity}x {item.name}
                  {item.notes && <span className="text-gray-500 italic"> ({item.notes})</span>}
                </span>
                <span className="text-gray-900">${(item.quantity * item.price).toFixed(2)}</span>
              </div>
            ))}
            {order.items.length > 2 && (
              <div className="text-sm text-gray-500">
                +{order.items.length - 2} more items
              </div>
            )}
          </div>
        </div>

        {order.deliveryAddress && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-start">
              <MapPin className="w-4 h-4 mr-2 mt-0.5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-700">{order.deliveryAddress}</p>
                {order.specialInstructions && (
                  <p className="text-xs text-gray-600 mt-1">
                    <strong>Instructions:</strong> {order.specialInstructions}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500">
            ETA: {format(parseISO(order.estimatedTime), 'HH:mm')}
          </div>
          
          <div className="flex space-x-2">
            {actions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className={`px-3 py-1 rounded-lg transition-colors text-sm ${action.className}`}
              >
                {action.label}
              </button>
            ))}
            <button
              onClick={() => setSelectedOrder(order)}
              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  const OrderModal = ({ order, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Order Details - {order.id}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Customer Information */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Customer Information</h3>
              <div className="space-y-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <p className="text-gray-900">{order.customerName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <p className="text-gray-900">{order.customerPhone}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <p className="text-gray-900">{order.customerEmail}</p>
                </div>
              </div>
            </div>

            {order.deliveryAddress && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Delivery Information</h3>
                <div className="space-y-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <p className="text-gray-900">{order.deliveryAddress}</p>
                  </div>
                  {order.specialInstructions && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Special Instructions</label>
                      <p className="text-gray-900">{order.specialInstructions}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Order Information */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Order Information</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">Order Time</span>
                  <span className="text-gray-900">{format(parseISO(order.orderTime), 'MMM dd, yyyy HH:mm')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">Estimated Time</span>
                  <span className="text-gray-900">{format(parseISO(order.estimatedTime), 'MMM dd, yyyy HH:mm')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">Order Type</span>
                  <span className="text-gray-900 capitalize">{order.orderType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">Status</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusConfig[order.status].color}`}>
                    {statusConfig[order.status].label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">Payment Status</span>
                  <span className={`font-medium ${paymentStatusConfig[order.paymentStatus].color}`}>
                    {paymentStatusConfig[order.paymentStatus].label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">Payment Method</span>
                  <span className="text-gray-900">{order.paymentMethod}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Order Items</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-900">{item.quantity}x {item.name}</span>
                    </div>
                    {item.notes && (
                      <p className="text-sm text-gray-600 italic mt-1">Note: {item.notes}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-900">${(item.quantity * item.price).toFixed(2)}</div>
                    <div className="text-sm text-gray-500">${item.price.toFixed(2)} each</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span className="text-gray-900">${order.tax.toFixed(2)}</span>
              </div>
              {order.deliveryFee > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="text-gray-900">${order.deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">${order.total.toFixed(2)}</span>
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
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Print Receipt</span>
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
          <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
          <p className="text-gray-600 mt-1">Track and manage incoming orders</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`p-2 rounded-lg transition-colors ${
              autoRefresh ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />
          </button>
          <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{orders.filter(o => o.status === 'pending').length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Preparing</p>
              <p className="text-2xl font-bold text-blue-600">{orders.filter(o => o.status === 'preparing').length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Revenue Today</p>
              <p className="text-2xl font-bold text-green-600">
                ${orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.total, 0).toFixed(2)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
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
                placeholder="Search orders..."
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
              <option value="preparing">Preparing</option>
              <option value="ready">Ready</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredOrders.length} of {orders.length} orders
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </AnimatePresence>
        
        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <ShoppingBag className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <OrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
};

export default OrdersManagement;
