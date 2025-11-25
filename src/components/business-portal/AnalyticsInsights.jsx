import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Clock, 
  Star, 
  Calendar,
  Download,
  Filter,
  RefreshCw,
  Eye,
  DollarSign,
  ShoppingBag,
  MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format, subDays, startOfWeek, endOfWeek } from 'date-fns';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';

const AnalyticsInsights = ({ businessData }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Sample analytics data
  const revenueData = [
    { date: '2024-03-21', revenue: 450, orders: 12, customers: 8 },
    { date: '2024-03-22', revenue: 380, orders: 8, customers: 6 },
    { date: '2024-03-23', revenue: 620, orders: 15, customers: 12 },
    { date: '2024-03-24', revenue: 520, orders: 11, customers: 9 },
    { date: '2024-03-25', revenue: 750, orders: 18, customers: 14 },
    { date: '2024-03-26', revenue: 680, orders: 16, customers: 13 },
    { date: '2024-03-27', revenue: 590, orders: 14, customers: 11 }
  ];

  const hourlyData = [
    { hour: '09:00', orders: 2, revenue: 45 },
    { hour: '10:00', orders: 3, revenue: 67 },
    { hour: '11:00', orders: 5, revenue: 123 },
    { hour: '12:00', orders: 8, revenue: 189 },
    { hour: '13:00', orders: 12, revenue: 267 },
    { hour: '14:00', orders: 6, revenue: 134 },
    { hour: '15:00', orders: 4, revenue: 89 },
    { hour: '16:00', orders: 3, revenue: 67 },
    { hour: '17:00', orders: 7, revenue: 156 },
    { hour: '18:00', orders: 15, revenue: 334 },
    { hour: '19:00', orders: 18, revenue: 402 },
    { hour: '20:00', orders: 14, revenue: 312 },
    { hour: '21:00', orders: 8, revenue: 178 },
    { hour: '22:00', orders: 3, revenue: 67 }
  ];

  const popularItems = [
    { name: 'Grilled Salmon', orders: 45, revenue: 1124.55, trend: 'up' },
    { name: 'Caesar Salad', orders: 38, revenue: 493.62, trend: 'up' },
    { name: 'Chocolate Lava Cake', orders: 32, revenue: 287.68, trend: 'down' },
    { name: 'Craft Beer Selection', orders: 28, revenue: 195.72, trend: 'up' },
    { name: 'Pasta Carbonara', orders: 24, revenue: 359.76, trend: 'stable' }
  ];

  const customerInsights = [
    { type: 'New Customers', count: 23, percentage: 34.8, trend: 'up' },
    { type: 'Returning Customers', count: 43, percentage: 65.2, trend: 'up' },
    { type: 'Average Order Value', value: 42.50, trend: 'up' },
    { type: 'Customer Satisfaction', value: 4.6, trend: 'stable' }
  ];

  const peakHours = [
    { time: '12:00 - 13:00', orders: 45, type: 'Lunch Rush' },
    { time: '18:00 - 20:00', orders: 67, type: 'Dinner Rush' },
    { time: '15:00 - 16:00', orders: 12, type: 'Afternoon Snack' }
  ];

  const reviews = [
    {
      id: 1,
      customer: 'Sarah Johnson',
      rating: 5,
      comment: 'Amazing food and excellent service! The salmon was perfectly cooked.',
      date: '2024-03-27',
      verified: true
    },
    {
      id: 2,
      customer: 'Mike Chen',
      rating: 4,
      comment: 'Great atmosphere and delicious food. Will definitely come back.',
      date: '2024-03-26',
      verified: true
    },
    {
      id: 3,
      customer: 'Emma Davis',
      rating: 5,
      comment: 'Best restaurant in town! The chocolate cake is to die for.',
      date: '2024-03-25',
      verified: false
    }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics & Insights</h1>
          <p className="text-gray-600 mt-1">Track performance and customer trends</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
          </select>
          <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">$3,990</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +15.3% vs last period
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">94</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +8.7% vs last period
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">New Customers</p>
              <p className="text-2xl font-bold text-gray-900">23</p>
              <p className="text-xs text-red-600 flex items-center mt-1">
                <TrendingDown className="w-3 h-3 mr-1" />
                -2.1% vs last period
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Rating</p>
              <p className="text-2xl font-bold text-gray-900">4.6</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <Star className="w-3 h-3 mr-1 fill-current" />
                +0.2 vs last period
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Trend */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="revenue">Revenue</option>
              <option value="orders">Orders</option>
              <option value="customers">Customers</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => format(new Date(value), 'MMM dd')}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(value) => format(new Date(value), 'MMM dd, yyyy')}
                formatter={(value) => [
                  selectedMetric === 'revenue' ? `$${value}` : value,
                  selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)
                ]}
              />
              <Area
                type="monotone"
                dataKey={selectedMetric}
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Peak Hours */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'orders' ? `${value} orders` : `$${value}`,
                  name === 'orders' ? 'Orders' : 'Revenue'
                ]}
              />
              <Bar dataKey="orders" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Popular Items */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Items</h3>
          <div className="space-y-4">
            {popularItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">{item.name}</span>
                    {getTrendIcon(item.trend)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {item.orders} orders • ${item.revenue.toFixed(2)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">#{index + 1}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Customer Insights */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Insights</h3>
          <div className="space-y-4">
            {customerInsights.map((insight, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-900">{insight.type}</div>
                  <div className="text-xs text-gray-500">
                    {insight.count ? `${insight.count} customers` : 
                     insight.percentage ? `${insight.percentage}%` : 
                     `$${insight.value}`}
                  </div>
                </div>
                <div className="flex items-center">
                  {getTrendIcon(insight.trend)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Peak Times */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Times</h3>
          <div className="space-y-4">
            {peakHours.map((peak, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{peak.time}</span>
                  <span className="text-sm text-blue-600">{peak.orders} orders</span>
                </div>
                <div className="text-xs text-gray-500">{peak.type}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Customer Reviews */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Customer Reviews</h3>
          <button className="text-blue-500 hover:text-blue-600 text-sm font-medium">
            View All Reviews
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((review) => (
            <div key={review.id} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-sm font-medium text-blue-600">
                      {review.customer.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{review.customer}</span>
                </div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-2">{review.comment}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{format(new Date(review.date), 'MMM dd, yyyy')}</span>
                {review.verified && (
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsInsights;
