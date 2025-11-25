import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  Menu, 
  Calendar, 
  ShoppingBag, 
  CreditCard, 
  BarChart3, 
  Megaphone, 
  Users, 
  Settings,
  LogOut,
  Bell,
  HelpCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const BusinessSidebar = ({ activeSection, onSectionChange, businessData, onLogout }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Business Profile', icon: Building2 },
    { id: 'menu', label: 'Menu Management', icon: Menu },
    { id: 'reservations', label: 'Reservations', icon: Calendar },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const bottomMenuItems = [
    { id: 'support', label: 'Support', icon: HelpCircle },
    { id: 'logout', label: 'Log Out', icon: LogOut }
  ];

  const handleItemClick = (itemId) => {
    if (itemId === 'logout') {
      onLogout();
    } else {
      onSectionChange(itemId);
    }
  };

  return (
    <motion.div 
      animate={{ width: isCollapsed ? '80px' : '256px' }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="glass-container border-r border-white/20 flex flex-col h-full relative"
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 z-10 w-6 h-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-cartaai-white" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-cartaai-white" />
        )}
      </button>

      {/* Logo and Business Info */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cartaai-red to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="font-semibold text-cartaai-white">MediConnect</h2>
              <p className="text-sm text-cartaai-white/70">Business Portal</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-medium text-cartaai-white">
              {businessData?.name?.charAt(0) || 'R'}
            </span>
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              <p className="text-sm font-medium text-cartaai-white">
                {businessData?.name || 'Ramona F.'}
              </p>
              <p className="text-xs text-cartaai-white/70">Business Owner</p>
            </motion.div>
          )}
          {!isCollapsed && <Bell className="w-4 h-4 text-cartaai-white/70" />}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.id}>
                <motion.button
                  whileHover={{ x: isCollapsed ? 0 : 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} px-3 py-2 rounded-lg text-left transition-colors ${
                    isActive 
                      ? 'bg-cartaai-red/20 text-cartaai-red' 
                      : 'text-cartaai-white/80 hover:bg-gray-500/20 hover:text-cartaai-white'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-cartaai-red' : 'text-cartaai-white/70'} ${isCollapsed ? '' : 'flex-shrink-0'}`} />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Menu */}
      <div className="p-4 border-t border-white/20">
        <ul className="space-y-1">
          {bottomMenuItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <li key={item.id}>
                <motion.button
                  whileHover={{ x: isCollapsed ? 0 : 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} px-3 py-2 rounded-lg text-left text-cartaai-white/80 hover:bg-gray-500/20 hover:text-cartaai-white transition-colors`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon className={`w-5 h-5 text-cartaai-white/70 ${isCollapsed ? '' : 'flex-shrink-0'}`} />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
};

export default BusinessSidebar;
