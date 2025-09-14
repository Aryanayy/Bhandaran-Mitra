import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Homepage } from './components/Homepage';
import { AdminDashboard } from './components/AdminDashboard';
import { GovernmentDashboard } from './components/GovernmentDashboard';
import { FarmerSupport } from './components/FarmerSupport';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Login } from './components/Login';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userType, setUserType] = useState<'admin' | 'government' | 'public'>('public');

  const handleLogin = (type: 'admin' | 'government') => {
    setUserType(type);
    setCurrentPage(type === 'admin' ? 'admin-dashboard' : 'gov-dashboard');
  };

  const handleLogout = () => {
    setUserType('public');
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Homepage onPageChange={setCurrentPage} />;
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'gov-dashboard':
        return <GovernmentDashboard />;
      case 'farmer-support':
        return <FarmerSupport />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'storage-management':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Storage Management</h2>
            <p className="text-gray-600">Advanced storage monitoring and control features coming soon...</p>
          </div>
        );
      case 'user-management':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">User Management</h2>
            <p className="text-gray-600">User and farmer account management features coming soon...</p>
          </div>
        );
      case 'reports':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Reports & Analytics</h2>
            <p className="text-gray-600">Comprehensive reporting and analytics dashboard coming soon...</p>
          </div>
        );
      case 'emergency-alerts':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Emergency Alert System</h2>
            <p className="text-gray-600">Emergency alert management and notification system coming soon...</p>
          </div>
        );
      case 'subsidy-tracking':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Subsidy Tracking</h2>
            <p className="text-gray-600">Government subsidy tracking and distribution management coming soon...</p>
          </div>
        );
      case 'crisis-management':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Crisis Management</h2>
            <p className="text-gray-600">Emergency crisis management and response system coming soon...</p>
          </div>
        );
      case 'policy-insights':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Policy Insights</h2>
            <p className="text-gray-600">Policy analysis and insights dashboard coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Settings</h2>
            <p className="text-gray-600">System settings and configuration options coming soon...</p>
          </div>
        );
      default:
        return <Homepage onPageChange={setCurrentPage} />;
    }
  };

  if (currentPage === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage} userType={userType}>
      {renderPage()}
    </Layout>
  );
}

export default App;