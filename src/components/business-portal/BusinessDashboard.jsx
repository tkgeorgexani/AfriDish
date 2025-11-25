import React, { useState } from 'react';
import { 
  BarChart3, 
  Calendar, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Bell,
  TrendingUp,
  Clock,
  Star,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const BusinessDashboard = ({ businessData }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  // Sample data - replace with real data
  const quickStats = {
    totalReservations: 47,
    totalOrders: 123,
    revenue: 2847.50,
    upcomingBookings: 12
  };

  const revenueData = [
    { name: 'Mon', revenue: 400, orders: 24 },
    { name: 'Tue', revenue: 300, orders: 18 },
    { name: 'Wed', revenue: 600, orders: 35 },
    { name: 'Thu', revenue: 800, orders: 42 },
    { name: 'Fri', revenue: 700, orders: 38 },
    { name: 'Sat', revenue: 900, orders: 55 },
    { name: 'Sun', revenue: 650, orders: 41 }
  ];

  const bloodPressureData = [
    { time: '6AM', systolic: 120, diastolic: 80 },
    { time: '12PM', systolic: 125, diastolic: 82 },
    { time: '6PM', systolic: 118, diastolic: 78 },
    { time: '12AM', systolic: 115, diastolic: 75 }
  ];

  const appointments = [
    {
      id: 1,
      time: '9:00 AM - 11:00 AM',
      customer: 'Mwansambo Medical College Hospital',
      type: 'Table Reservation',
      status: 'confirmed'
    },
    {
      id: 2,
      time: '2:00 PM - 3:00 PM',
      customer: 'Hand examination',
      type: 'Private Dining',
      status: 'pending'
    }
  ];

  const prescriptions = [
    { id: 1, name: 'Cardiology Prescription', status: 'Active', date: '2024-03-15' },
    { id: 2, name: 'Dentist Prescription', status: 'Pending', date: '2024-03-14' },
    { id: 3, name: 'Surgeon Prescription', status: 'Completed', date: '2024-03-13' }
  ];

  const tests = [
    { name: 'Glucose', value: '94.0394', average: '111 mg/dl', status: 'normal' },
    { name: 'Glycosylated HGB', value: '6.61574', average: '7.2%', status: 'good' },
    { name: 'Ketone bodies', value: '6.61574', average: '-', status: 'normal' },
    { name: 'C-reactive protein', value: '6.61574', average: '6.1 mg/l', status: 'elevated' }
  ];

  const notifications = [
    { id: 1, message: 'New reservation from John Doe', time: '5 min ago', type: 'booking' },
    { id: 2, message: 'Payment received - $125.00', time: '15 min ago', type: 'payment' },
    { id: 3, message: 'Menu item out of stock: Grilled Salmon', time: '1 hour ago', type: 'inventory' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, {businessData?.name || 'Business Owner'}</p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <div className="relative">
            <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-gray-800" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Welcome Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-xl font-semibold mb-2">Check Your Health Regularly</h2>
              <p className="text-blue-100 mb-4">Monitor your business performance and stay on top of your operations</p>
              <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Book Appointment
              </button>
            </div>
            <div className="absolute right-4 top-4">
              <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Health Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Hemoglobin</span>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-gray-900">16.4 <span className="text-sm font-normal text-gray-500">g/dl</span></div>
              <div className="mt-2">
                <ResponsiveContainer width="100%" height={40}>
                  <LineChart data={bloodPressureData.slice(0, 4)}>
                    <Line type="monotone" dataKey="systolic" stroke="#ef4444" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Blood Pressure</span>
                <BarChart3 className="w-4 h-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold text-gray-900">100 <span className="text-sm font-normal text-gray-500">mmHg</span></div>
              <div className="mt-2">
                <ResponsiveContainer width="100%" height={40}>
                  <BarChart data={revenueData.slice(0, 7)}>
                    <Bar dataKey="orders" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Tests Table */}
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Tests</h3>
              <div className="flex items-center space-x-2">
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Download className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Time</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Average</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Indicator</th>
                  </tr>
                </thead>
                <tbody>
                  {tests.map((test, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{test.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{test.value}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{test.average}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <ResponsiveContainer width={60} height={20}>
                            <LineChart data={bloodPressureData.slice(0, 3)}>
                              <Line 
                                type="monotone" 
                                dataKey="systolic" 
                                stroke={test.status === 'normal' ? '#10b981' : test.status === 'good' ? '#3b82f6' : '#ef4444'} 
                                strokeWidth={2} 
                                dot={false} 
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Calendar Widget */}
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Today, 27 March</h3>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['18', '19', '20', '21', '22', '23', '24'].map((day, index) => (
                <div 
                  key={day} 
                  className={`text-center py-2 text-sm ${index === 2 ? 'bg-blue-500 text-white rounded-lg' : 'text-gray-600'}`}
                >
                  {day}
                </div>
              ))}
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                <div key={day} className="text-center text-xs text-gray-400">
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Doctor's Appointments */}
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Doctor's Appointments</h3>
              <a href="#" className="text-blue-500 text-sm hover:text-blue-600">See all</a>
            </div>
            <div className="space-y-3">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="border-l-4 border-blue-500 pl-3 py-2">
                  <div className="text-sm font-medium text-gray-900">{appointment.time}</div>
                  <div className="text-sm text-gray-600">{appointment.customer}</div>
                  <div className="text-xs text-gray-500">{appointment.type}</div>
                </div>
              ))}
            </div>
          </div>

          {/* My Prescriptions */}
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">My prescriptions</h3>
              <a href="#" className="text-blue-500 text-sm hover:text-blue-600">See all</a>
            </div>
            <div className="space-y-3">
              {prescriptions.map((prescription) => (
                <div key={prescription.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{prescription.name}</div>
                      <div className="text-xs text-gray-500">{prescription.date}</div>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboard;
