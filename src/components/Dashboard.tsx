import React from 'react';
import { 
  TrendingUp, 
  Droplets, 
  Thermometer, 
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Wheat
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Farm Area</p>
              <p className="text-3xl font-bold text-gray-800">245 acres</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">+8%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Wheat className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Crops</p>
              <p className="text-3xl font-bold text-gray-800">12</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">+15%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Storage Capacity</p>
              <p className="text-3xl font-bold text-gray-800">85%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-amber-500" />
                <span className="text-amber-500 text-sm ml-1">+5%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Revenue (Month)</p>
              <p className="text-3xl font-bold text-gray-800">$45,230</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500 text-sm ml-1">+12%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Weather & Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Current Weather</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Thermometer className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700">Temperature</span>
              </div>
              <span className="font-semibold text-gray-800">24°C</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Droplets className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700">Humidity</span>
              </div>
              <span className="font-semibold text-gray-800">68%</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Optimal for planting</span>
              </div>
              <span className="text-green-600 font-medium">Good</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-red-50 border-l-4 border-red-500 rounded">
              <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">Heavy Rain Alert</p>
                <p className="text-xs text-red-600">Expected in 6 hours - Secure crops</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
              <Clock className="w-5 h-5 text-yellow-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-800">Harvest Reminder</p>
                <p className="text-xs text-yellow-600">Wheat field A ready for harvest</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 bg-green-50 border-l-4 border-green-500 rounded">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-800">Irrigation Complete</p>
                <p className="text-xs text-green-600">Section B watering finished</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crop Overview */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Crop Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">Wheat</h4>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Growing</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">45 acres</p>
            <p className="text-sm text-gray-600">Expected harvest: March 2025</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Growth Progress</span>
                <span>75%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '75%'}}></div>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">Corn</h4>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Planted</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">32 acres</p>
            <p className="text-sm text-gray-600">Expected harvest: May 2025</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Growth Progress</span>
                <span>45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{width: '45%'}}></div>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">Soybeans</h4>
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">Ready</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">28 acres</p>
            <p className="text-sm text-gray-600">Ready for harvest</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Growth Progress</span>
                <span>100%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{width: '100%'}}></div>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">Vegetables</h4>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Growing</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">15 acres</p>
            <p className="text-sm text-gray-600">Expected harvest: Jan 2025</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Growth Progress</span>
                <span>60%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '60%'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};