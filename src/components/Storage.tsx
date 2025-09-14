import React from 'react';
import { Package, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

export const Storage: React.FC = () => {
  const storageData = [
    { id: 1, item: 'Wheat', quantity: '2,450 tons', capacity: '85%', status: 'Good', location: 'Warehouse A' },
    { id: 2, item: 'Corn', quantity: '1,890 tons', capacity: '67%', status: 'Good', location: 'Warehouse B' },
    { id: 3, item: 'Soybeans', quantity: '980 tons', capacity: '92%', status: 'Near Full', location: 'Warehouse A' },
    { id: 4, item: 'Rice', quantity: '1,200 tons', capacity: '45%', status: 'Good', location: 'Warehouse C' },
    { id: 5, item: 'Fertilizer', quantity: '560 tons', capacity: '78%', status: 'Good', location: 'Storage D' }
  ];

  return (
    <div className="space-y-6">
      {/* Storage Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Storage Capacity</p>
              <p className="text-3xl font-bold text-gray-800">150 tons</p>
              <button className="mt-3 bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors">
                View Details
              </button>
            </div>
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
              <Package className="w-8 h-8 text-gray-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Available Storage</p>
              <p className="text-3xl font-bold text-gray-800">35 tons</p>
              <button className="mt-3 bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors">
                Manage Storage
              </button>
            </div>
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Used Storage</p>
              <p className="text-3xl font-bold text-gray-800">115 tons</p>
              <button className="mt-3 bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors">
                View Usage
              </button>
            </div>
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Storage Growth Rate</p>
              <p className="text-3xl font-bold text-gray-800">8% per month</p>
              <button className="mt-3 bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors">
                Analyze Growth
              </button>
            </div>
            <div className="w-16 h-16 bg-amber-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Current Inventory</h3>
            <button className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </div>
          <p className="text-gray-600 mt-1">Monitor and manage your storage inventory effectively</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">ITEM</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">QUANTITY</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">CAPACITY</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">STATUS</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">LOCATION</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {storageData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <Package className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-800">{item.item}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{item.quantity}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            parseInt(item.capacity) >= 90 ? 'bg-red-500' : 
                            parseInt(item.capacity) >= 70 ? 'bg-amber-500' : 'bg-green-500'
                          }`}
                          style={{width: item.capacity}}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{item.capacity}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'Good' ? 'bg-green-100 text-green-800' :
                      item.status === 'Near Full' ? 'bg-amber-100 text-amber-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.status === 'Good' ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      <span>{item.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{item.location}</td>
                  <td className="px-6 py-4">
                    <button className="text-pink-600 hover:text-pink-700 font-medium text-sm">
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">Showing 1 to 5 of 12 results</p>
        </div>
      </div>
    </div>
  );
};