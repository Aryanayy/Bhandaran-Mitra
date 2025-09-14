import React from 'react';
import { Plus, Edit3, User } from 'lucide-react';

export const UserManagement: React.FC = () => {
  const users = [
    { 
      id: 1, 
      name: 'John Peterson', 
      email: 'john.peterson@farmmanager.com',
      role: 'Farm Manager', 
      status: 'Active',
      avatar: 'JP'
    },
    { 
      id: 2, 
      name: 'Sarah Williams', 
      email: 'sarah.williams@farmmanager.com',
      role: 'Crop Specialist', 
      status: 'Active',
      avatar: 'SW'
    },
    { 
      id: 3, 
      name: 'Mike Johnson', 
      email: 'mike.johnson@farmmanager.com',
      role: 'Equipment Operator', 
      status: 'Inactive',
      avatar: 'MJ'
    },
    { 
      id: 4, 
      name: 'Emily Davis', 
      email: 'emily.davis@farmmanager.com',
      role: 'Field Worker', 
      status: 'Active',
      avatar: 'ED'
    },
    { 
      id: 5, 
      name: 'Robert Brown', 
      email: 'robert.brown@farmmanager.com',
      role: 'Storage Manager', 
      status: 'Active',
      avatar: 'RB'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gray-100 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">User & Farm Management</h2>
        <p className="text-gray-600">Efficiently manage user roles and farm operations with comprehensive oversight.</p>
      </div>

      {/* Management Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button className="py-4 px-1 border-b-2 border-pink-600 font-medium text-sm text-pink-600">
              User Management
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700 hover:border-gray-300">
              Farm Operations
            </button>
          </nav>
        </div>

        <div className="p-6">
          {/* User Roles Section */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Farm Team Members</h3>
            <button className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add New User</span>
            </button>
          </div>

          {/* User Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 rounded-lg">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">USER</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">ROLE</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">STATUS</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">{user.role}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-gray-600 hover:text-pink-600 transition-colors">
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">Showing 1 to 5 of 25 results</p>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                ‹
              </button>
              <button className="px-3 py-1 text-sm bg-pink-600 text-white rounded">1</button>
              <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">2</button>
              <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">3</button>
              <span className="px-2 text-sm text-gray-600">...</span>
              <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">5</button>
              <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};