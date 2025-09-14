import React from 'react';
import { AlertTriangle, MapPin, Bell, CheckCircle, Clock } from 'lucide-react';

export const WeatherAlerts: React.FC = () => {
  const alertsData = [
    { 
      id: 1, 
      date: '2024-12-26 14:30', 
      location: 'Farm Sector A', 
      status: 'Active',
      type: 'Heavy Rain',
      severity: 'High',
      description: 'Expected heavy rainfall in the next 6 hours. Secure crops and equipment.'
    },
    { 
      id: 2, 
      date: '2024-12-25 18:00', 
      location: 'Farm Sector B', 
      status: 'Resolved',
      type: 'Frost Warning',
      severity: 'Medium',
      description: 'Frost conditions resolved. Temperature back to normal range.'
    },
    { 
      id: 3, 
      date: '2024-12-24 09:15', 
      location: 'Farm Sector C', 
      status: 'Active',
      type: 'High Winds',
      severity: 'Medium',
      description: 'Strong winds expected. Secure loose materials and check irrigation systems.'
    },
    { 
      id: 4, 
      date: '2024-12-23 12:45', 
      location: 'Farm Sector A', 
      status: 'Resolved',
      type: 'Drought Alert',
      severity: 'Low',
      description: 'Sufficient rainfall received. Drought conditions have been resolved.'
    },
    { 
      id: 5, 
      date: '2024-12-22 16:20', 
      location: 'Farm Sector D', 
      status: 'Active',
      type: 'Temperature Drop',
      severity: 'High',
      description: 'Significant temperature drop expected. Protect sensitive crops.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Alert Trigger Section */}
      <div className="bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Weather Alert Control</h2>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Trigger New Alert</h3>
            <p className="text-gray-600 mb-4">
              Initiate a new weather alert to notify farmers in specific areas about upcoming weather conditions.
            </p>
            <button className="bg-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Trigger Alert</span>
            </button>
          </div>
          <div className="w-32 h-32 bg-gradient-to-br from-teal-400 to-teal-500 rounded-xl flex items-center justify-center ml-6">
            <div className="text-center">
              <Bell className="w-12 h-12 text-white mx-auto mb-2" />
              <div className="flex space-x-1">
                <div className="w-1 h-1 bg-white rounded-full animate-ping"></div>
                <div className="w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Location Map Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Alert Location Map</h3>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-8 h-96 flex items-center justify-center border border-green-200">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Interactive Farm Map</h4>
            <p className="text-gray-600 mb-4">Visual representation of alert locations across farm sectors</p>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">High Priority</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Medium Priority</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Low Priority</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Logs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Alert Logs</h3>
          <p className="text-gray-600 mt-1">Track and manage all weather alerts and notifications</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">DATE & TIME</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">LOCATION</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">ALERT TYPE</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">SEVERITY</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">STATUS</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {alertsData.map((alert) => (
                <tr key={alert.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-600 font-mono text-sm">{alert.date}</td>
                  <td className="px-6 py-4 text-gray-800">{alert.location}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      <span className="text-gray-800">{alert.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      alert.severity === 'High' ? 'bg-red-100 text-red-800' :
                      alert.severity === 'Medium' ? 'bg-amber-100 text-amber-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {alert.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      alert.status === 'Active' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {alert.status === 'Active' ? <Clock className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                      <span>{alert.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-pink-600 hover:text-pink-700 font-medium text-sm">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-600">Showing 1 to 5 of 15 results</p>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 text-sm bg-pink-600 text-white rounded">1</button>
            <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">2</button>
            <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">3</button>
            <span className="px-2 text-sm text-gray-600">...</span>
            <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">5</button>
            <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};