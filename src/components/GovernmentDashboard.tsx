import React from 'react';
import { 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Shield,
  DollarSign,
  BarChart3,
  Bell,
  CheckCircle
} from 'lucide-react';

export const GovernmentDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Key Government Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Subsidies Distributed</p>
              <p className="text-3xl font-bold text-gray-800">₹2.4Cr</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">+15%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Farmers Supported</p>
              <p className="text-3xl font-bold text-gray-800">12,450</p>
              <div className="flex items-center mt-2">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="text-blue-500 text-sm ml-1">+8%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Market Stability</p>
              <p className="text-3xl font-bold text-gray-800">92%</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">Stable</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Alerts</p>
              <p className="text-3xl font-bold text-gray-800">3</p>
              <div className="flex items-center mt-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="text-amber-500 text-sm ml-1">Medium</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Bell className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Subsidy & Support Tracking */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Subsidy & Support Tracking</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Recent Subsidies</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">Storage Infrastructure</p>
                  <p className="text-sm text-gray-600">2,450 farmers benefited</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">₹85 Lakhs</p>
                  <p className="text-xs text-gray-500">Distributed</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">Equipment Subsidy</p>
                  <p className="text-sm text-gray-600">1,890 farmers benefited</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">₹65 Lakhs</p>
                  <p className="text-xs text-gray-500">Distributed</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">Training Programs</p>
                  <p className="text-sm text-gray-600">3,200 farmers trained</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-amber-600">₹25 Lakhs</p>
                  <p className="text-xs text-gray-500">Allocated</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Support Distribution</h4>
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-pink-600 mx-auto mb-4" />
                <h5 className="text-lg font-semibold text-gray-800 mb-2">Distribution Analytics</h5>
                <p className="text-gray-600 mb-4">Visual representation of subsidy distribution across regions</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="w-4 h-4 bg-pink-600 rounded mx-auto mb-1"></div>
                    <span className="text-gray-600">North: 35%</span>
                  </div>
                  <div>
                    <div className="w-4 h-4 bg-pink-400 rounded mx-auto mb-1"></div>
                    <span className="text-gray-600">South: 28%</span>
                  </div>
                  <div>
                    <div className="w-4 h-4 bg-pink-300 rounded mx-auto mb-1"></div>
                    <span className="text-gray-600">East: 22%</span>
                  </div>
                  <div>
                    <div className="w-4 h-4 bg-pink-200 rounded mx-auto mb-1"></div>
                    <span className="text-gray-600">West: 15%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisis Management Mode */}
      <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Crisis Management Mode</h3>
              <p className="text-gray-600">Emergency actions during shortages or price hikes</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-red-600 font-medium">Monitoring Active</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-red-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Emergency Release</span>
          </button>
          <button className="bg-amber-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors flex items-center justify-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Price Control</span>
          </button>
          <button className="bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
            <Users className="w-5 h-5" />
            <span>Farmer Support</span>
          </button>
        </div>
      </div>

      {/* Policy Insights */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Policy Insights & Statistics</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="col-span-2">
            <h4 className="font-medium text-gray-800 mb-3">Market Impact Analysis</h4>
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 h-48 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-pink-600 mx-auto mb-2" />
                <h5 className="text-lg font-semibold text-gray-800 mb-2">Policy Effectiveness</h5>
                <p className="text-gray-600 mb-2">Storage policies have reduced price volatility by 35%</p>
                <div className="flex justify-center space-x-4 text-sm">
                  <span className="text-green-600">↑ Farmer Income: +25%</span>
                  <span className="text-blue-600">↓ Wastage: -40%</span>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Key Metrics</h4>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Storage Utilization</p>
                <p className="text-xl font-bold text-green-600">78%</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Quality Retention</p>
                <p className="text-xl font-bold text-blue-600">92%</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <p className="text-sm text-gray-600">Market Coverage</p>
                <p className="text-xl font-bold text-amber-600">85%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};