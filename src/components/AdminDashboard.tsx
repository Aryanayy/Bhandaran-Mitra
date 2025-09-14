import React from 'react';
import { 
  TrendingUp, 
  Thermometer, 
  Droplets, 
  Wind,
  AlertTriangle,
  CheckCircle,
  Users,
  Package,
  Bell,
  FileText
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Live Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Storage Levels</p>
              <p className="text-3xl font-bold text-gray-800">85%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">+5%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Humidity</p>
              <p className="text-3xl font-bold text-gray-800">65%</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">Optimal</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Droplets className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Temperature</p>
              <p className="text-3xl font-bold text-gray-800">18°C</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">Normal</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Thermometer className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Gas Levels</p>
              <p className="text-3xl font-bold text-gray-800">Normal</p>
              <div className="flex items-center mt-2">
                <Wind className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">Safe</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Wind className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Report Generation & Emergency Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Report Generation</h3>
          <p className="text-gray-600 mb-6">Generate comprehensive reports for analysis and compliance</p>
          
          <div className="space-y-4">
            <button className="w-full bg-pink-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors flex items-center justify-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Daily Report</span>
            </button>
            <button className="w-full border border-pink-600 text-pink-600 px-4 py-3 rounded-lg font-medium hover:bg-pink-50 transition-colors flex items-center justify-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Weekly Report</span>
            </button>
            <button className="w-full border border-pink-600 text-pink-600 px-4 py-3 rounded-lg font-medium hover:bg-pink-50 transition-colors flex items-center justify-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Monthly Report</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Emergency Alert Control</h3>
          <p className="text-gray-600 mb-6">Quick response actions for critical situations</p>
          
          <div className="space-y-4">
            <button className="w-full bg-red-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Send Emergency Alert</span>
            </button>
            <button className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
              <Wind className="w-5 h-5" />
              <span>Activate Ventilation</span>
            </button>
            <button className="w-full bg-amber-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors flex items-center justify-center space-x-2">
              <AlertTriangle className="w-5 h-5" />
              <span>Temperature Control</span>
            </button>
          </div>
        </div>
      </div>

      {/* Storage Overview */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Storage Facility Overview</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">Warehouse A</h4>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Optimal</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">2,450 tons</p>
            <p className="text-sm text-gray-600">Capacity: 85%</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Storage Level</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">Warehouse B</h4>
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">Warning</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">1,890 tons</p>
            <p className="text-sm text-gray-600">Capacity: 92%</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Storage Level</span>
                <span>92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{width: '92%'}}></div>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">Warehouse C</h4>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Good</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">1,200 tons</p>
            <p className="text-sm text-gray-600">Capacity: 67%</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Storage Level</span>
                <span>67%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '67%'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market & Supply Chain Insights */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Market & Supply Chain Insights</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Price Trends</h4>
            <div className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-lg p-6 h-48 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-pink-600 mx-auto mb-2" />
                <p className="text-gray-700">Current Price: ₹45/kg</p>
                <p className="text-sm text-green-600">↑ 8% from last week</p>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Supply Chain Status</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Transportation</span>
                <span className="text-green-600 font-medium">On Schedule</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">Quality Control</span>
                <span className="text-blue-600 font-medium">Passed</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                <span className="text-gray-700">Market Demand</span>
                <span className="text-amber-600 font-medium">High</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};