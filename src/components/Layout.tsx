import React, { ReactNode } from 'react';
import { 
  Home, 
  Shield, 
  Users, 
  BarChart3, 
  Settings,
  Bell,
  User,
  Phone,
  Info,
  LogIn
} from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  userType?: 'admin' | 'government' | 'public';
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onPageChange, userType = 'public' }) => {
  const getMenuItems = () => {
    if (userType === 'admin') {
      return [
        { id: 'admin-dashboard', label: 'Central Dashboard', icon: Home },
        { id: 'storage-management', label: 'Storage Management', icon: Shield },
        { id: 'user-management', label: 'User Management', icon: Users },
        { id: 'reports', label: 'Reports', icon: BarChart3 },
        { id: 'emergency-alerts', label: 'Emergency Alerts', icon: Bell },
        { id: 'settings', label: 'Settings', icon: Settings },
      ];
    } else if (userType === 'government') {
      return [
        { id: 'gov-dashboard', label: 'Government Dashboard', icon: Home },
        { id: 'subsidy-tracking', label: 'Subsidy Tracking', icon: BarChart3 },
        { id: 'crisis-management', label: 'Crisis Management', icon: Bell },
        { id: 'policy-insights', label: 'Policy Insights', icon: Shield },
        { id: 'settings', label: 'Settings', icon: Settings },
      ];
    } else {
      return [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'farmer-support', label: 'Farmer Support', icon: Users },
        { id: 'about', label: 'About', icon: Info },
        { id: 'contact', label: 'Contact', icon: Phone },
      ];
    }
  };

  const menuItems = getMenuItems();

  if (userType === 'public') {
    return (
      <div className="min-h-screen bg-white">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-pink-700 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">BHANDARAN MITRA</h1>
                  <p className="text-xs text-gray-600">Onion Storage & Management</p>
                </div>
              </div>
              
              <nav className="hidden md:flex items-center space-x-8">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onPageChange(item.id)}
                    className={`text-sm font-medium transition-colors ${
                      currentPage === item.id 
                        ? 'text-pink-600' 
                        : 'text-gray-700 hover:text-pink-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => onPageChange('login')}
                  className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors flex items-center space-x-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-50 border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-gray-600">© 2025 Bhandaran Mitra. Protecting Every Layer, Saving Every Harvest.</p>
              <p className="text-sm text-gray-500 mt-2">Led by Team Sanrakshaks </p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-pink-700 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">BHANDARAN MITRA</h1>
              <p className="text-sm text-gray-600">
                {userType === 'admin' ? 'Admin Portal' : 'Government Portal'}
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onPageChange(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      isActive 
                        ? 'bg-pink-600 text-white shadow-lg' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">© 2025 Bhandaran Mitra</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-bold text-gray-800 capitalize">
                {currentPage.replace('-', ' ')}
              </h2>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-pink-600 rounded-full"></span>
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-600 to-pink-700 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {userType === 'admin' ? 'Admin User' : 'Government Official'}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};