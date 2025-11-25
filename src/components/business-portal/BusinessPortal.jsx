import React, { useState } from 'react';
import BusinessLogin from './BusinessLogin';
import BusinessSidebar from './BusinessSidebar';
import BusinessDashboard from './BusinessDashboard';
import BusinessProfile from './BusinessProfile';
import MenuManagement from './MenuManagement';
import ReservationsManagement from './ReservationsManagement';
import OrdersManagement from './OrdersManagement';
import PaymentsTransactions from './PaymentsTransactions';
import AnalyticsInsights from './AnalyticsInsights';
import MarketingPromotions from './MarketingPromotions';
import CustomerManagement from './CustomerManagement';
import BusinessSettings from './BusinessSettings';

const BusinessPortal = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [businessData, setBusinessData] = useState({
    name: 'Ramona F.',
    email: 'ramona@restaurant.com',
    businessName: 'Delicious Bistro',
    location: 'Downtown, City Center'
  });

  const handleLogin = (loginData) => {
    setIsLoggedIn(true);
    // In a real app, you would validate credentials and fetch business data
    setBusinessData({
      ...businessData,
      email: loginData.email
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveSection('dashboard');
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <BusinessDashboard businessData={businessData} />;
      case 'profile':
        return <BusinessProfile businessData={businessData} onUpdate={setBusinessData} />;
      case 'menu':
        return <MenuManagement businessData={businessData} />;
      case 'reservations':
        return <ReservationsManagement businessData={businessData} />;
      case 'orders':
        return <OrdersManagement businessData={businessData} />;
      case 'payments':
        return <PaymentsTransactions businessData={businessData} />;
      case 'analytics':
        return <AnalyticsInsights businessData={businessData} />;
      case 'marketing':
        return <MarketingPromotions businessData={businessData} />;
      case 'customers':
        return <CustomerManagement businessData={businessData} />;
      case 'settings':
        return <BusinessSettings businessData={businessData} onUpdate={setBusinessData} />;
      default:
        return <BusinessDashboard businessData={businessData} />;
    }
  };

  if (!isLoggedIn) {
    return <BusinessLogin onLogin={handleLogin} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex h-screen bg-gray-50">
      <BusinessSidebar 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        businessData={businessData}
        onLogout={handleLogout}
      />
      <div className="flex-1 overflow-auto">
        {renderActiveSection()}
      </div>
    </div>
  );
};

export default BusinessPortal;
