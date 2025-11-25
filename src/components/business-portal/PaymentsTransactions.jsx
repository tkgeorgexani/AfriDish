import React, { useState } from 'react';
import { 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download, 
  Filter,
  Search,
  Eye,
  RefreshCw,
  AlertCircle,
  Check,
  X,
  Clock,
  Smartphone,
  Banknote
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const PaymentsTransactions = ({ businessData }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('thisMonth');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const [transactions, setTransactions] = useState([
    {
      id: 'TXN-001',
      orderId: 'ORD-001',
      customerName: 'Alice Johnson',
      amount: 88.65,
      paymentMethod: 'Credit Card',
      provider: 'Visa',
      status: 'completed',
      timestamp: '2024-03-27T18:45:00Z',
      fee: 2.66,
      netAmount: 85.99,
      reference: 'visa_1234567890'
    },
    {
      id: 'TXN-002',
      orderId: 'ORD-002',
      customerName: 'Bob Smith',
      amount: 18.67,
      paymentMethod: 'Cash',
      provider: 'Cash',
      status: 'completed',
      timestamp: '2024-03-27T17:50:00Z',
      fee: 0,
      netAmount: 18.67,
      reference: 'cash_001'
    },
    {
      id: 'TXN-003',
      orderId: 'ORD-003',
      customerName: 'Carol Davis',
      amount: 60.06,
      paymentMethod: 'Airtel Money',
      provider: 'Airtel',
      status: 'pending',
      timestamp: '2024-03-27T19:05:00Z',
      fee: 1.80,
      netAmount: 58.26,
      reference: 'airtel_987654321'
    },
    {
      id: 'TXN-004',
      orderId: 'ORD-004',
      customerName: 'David Wilson',
      amount: 30.76,
      paymentMethod: 'TNM Mpamba',
      provider: 'TNM',
      status: 'completed',
      timestamp: '2024-03-27T16:35:00Z',
      fee: 0.92,
      netAmount: 29.84,
      reference: 'tnm_456789123'
    },
    {
      id: 'TXN-005',
      orderId: 'ORD-005',
      customerName: 'Eva Martinez',
      amount: 45.30,
      paymentMethod: 'Credit Card',
      provider: 'Mastercard',
      status: 'failed',
      timestamp: '2024-03-27T20:15:00Z',
      fee: 0,
      netAmount: 0,
      reference: 'mc_failed_001'
    }
  ]);

  // Sample revenue data for charts
  const revenueData = [
    { date: '2024-03-20', revenue: 450, transactions: 12 },
    { date: '2024-03-21', revenue: 380, transactions: 8 },
    { date: '2024-03-22', revenue: 620, transactions: 15 },
    { date: '2024-03-23', revenue: 520, transactions: 11 },
    { date: '2024-03-24', revenue: 750, transactions: 18 },
    { date: '2024-03-25', revenue: 680, transactions: 16 },
    { date: '2024-03-26', revenue: 590, transactions: 14 },
    { date: '2024-03-27', revenue: 198.08, transactions: 4 }
  ];

  const paymentMethodData = [
    { name: 'Credit Card', value: 40, color: '#3B82F6' },
    { name: 'Airtel Money', value: 30, color: '#EF4444' },
    { name: 'TNM Mpamba', value: 20, color: '#10B981' },
    { name: 'Cash', value: 10, color: '#F59E0B' }
  ];

  const statusConfig = {
    completed: {
      color: 'bg-green-100 text-green-800 border-green-200',
      icon: Check,
      label: 'Completed'
    },
    pending: {
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      icon: Clock,
      label: 'Pending'
    },
    failed: {
      color: 'bg-red-100 text-red-800 border-red-200',
      icon: X,
      label: 'Failed'
    }
  };

  const paymentMethodIcons = {
    'Credit Card': CreditCard,
    'Airtel Money': Smartphone,
    'TNM Mpamba': Smartphone,
    'Cash': Banknote
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.orderId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPayment = paymentFilter === 'all' || transaction.paymentMethod === paymentFilter;
    return matchesSearch && matchesPayment;
  });

  const totalRevenue = transactions.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.netAmount, 0);
  const totalFees = transactions.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.fee, 0);
  const pendingAmount = transactions.filter(t => t.status === 'pending').reduce((sum, t) => sum + t.amount, 0);

  const TransactionCard = ({ transaction }) => {
    const statusInfo = statusConfig[transaction.status];
    const StatusIcon = statusInfo.icon;
    const PaymentIcon = paymentMethodIcons[transaction.paymentMethod];

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <PaymentIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{transaction.id}</h3>
              <p className="text-sm text-gray-600">{transaction.customerName}</p>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${statusInfo.color}`}>
            <StatusIcon className="w-3 h-3 inline mr-1" />
            {statusInfo.label}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Amount</p>
            <p className="text-lg font-semibold text-gray-900">${transaction.amount.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Net Amount</p>
            <p className="text-lg font-semibold text-green-600">${transaction.netAmount.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Payment Method</p>
            <p className="text-sm text-gray-900">{transaction.paymentMethod}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Time</p>
            <p className="text-sm text-gray-900">{format(parseISO(transaction.timestamp), 'HH:mm')}</p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>Order: {transaction.orderId}</span>
            {transaction.fee > 0 && (
              <span>Fee: ${transaction.fee.toFixed(2)}</span>
            )}
          </div>
          
          <button
            onClick={() => setSelectedTransaction(transaction)}
            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  };

  const TransactionModal = ({ transaction, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Transaction Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID</label>
              <p className="text-gray-900 font-mono">{transaction.id}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
              <p className="text-gray-900">{transaction.orderId}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
              <p className="text-gray-900">{transaction.customerName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
              <p className="text-gray-900">{transaction.paymentMethod} ({transaction.provider})</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reference</label>
              <p className="text-gray-900 font-mono text-sm">{transaction.reference}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${statusConfig[transaction.status].color}`}>
                {statusConfig[transaction.status].label}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Timestamp</label>
              <p className="text-gray-900">{format(parseISO(transaction.timestamp), 'MMM dd, yyyy HH:mm:ss')}</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Amount</span>
                <span className="text-sm font-medium text-gray-900">${transaction.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Processing Fee</span>
                <span className="text-sm font-medium text-red-600">-${transaction.fee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2">
                <span className="text-sm font-medium text-gray-900">Net Amount</span>
                <span className="text-sm font-bold text-green-600">${transaction.netAmount.toFixed(2)}</span>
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
            <span>Download Receipt</span>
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
          <h1 className="text-3xl font-bold text-gray-900">Payments & Transactions</h1>
          <p className="text-gray-600 mt-1">Monitor revenue and payment processing</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="today">Today</option>
            <option value="thisWeek">This Week</option>
            <option value="thisMonth">This Month</option>
            <option value="lastMonth">Last Month</option>
          </select>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12.5% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Processing Fees</p>
              <p className="text-2xl font-bold text-red-600">${totalFees.toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">
                {((totalFees / (totalRevenue + totalFees)) * 100).toFixed(1)}% of gross
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Payments</p>
              <p className="text-2xl font-bold text-yellow-600">${pendingAmount.toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">
                {transactions.filter(t => t.status === 'pending').length} transactions
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-blue-600">
                {((transactions.filter(t => t.status === 'completed').length / transactions.length) * 100).toFixed(1)}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {transactions.filter(t => t.status === 'failed').length} failed transactions
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Check className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Trend */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => format(parseISO(value), 'MMM dd')}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(value) => format(parseISO(value), 'MMM dd, yyyy')}
                formatter={(value, name) => [`$${value}`, name === 'revenue' ? 'Revenue' : 'Transactions']}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentMethodData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {paymentMethodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {paymentMethodData.map((method, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: method.color }}
                ></div>
                <span className="text-sm text-gray-700">{method.name}</span>
                <span className="text-sm text-gray-500 ml-auto">{method.value}%</span>
              </div>
            ))}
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
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
            
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Payment Methods</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Airtel Money">Airtel Money</option>
              <option value="TNM Mpamba">TNM Mpamba</option>
              <option value="Cash">Cash</option>
            </select>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredTransactions.map(transaction => (
            <TransactionCard key={transaction.id} transaction={transaction} />
          ))}
        </AnimatePresence>
        
        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <CreditCard className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <TransactionModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </div>
  );
};

export default PaymentsTransactions;
