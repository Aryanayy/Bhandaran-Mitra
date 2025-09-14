import React from 'react';
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  Brain,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Shield
} from 'lucide-react';

export const FarmerSupport: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Farmer Support Center</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Comprehensive support system for onion farmers with storage best practices, 
          government schemes access, and AI-powered insights.
        </p>
      </div>

      {/* Storage Best Practices */}
      <section className="mb-16">
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-pink-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Storage Best Practices</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Pre-Storage Preparation</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Proper curing for 2-3 weeks</li>
                <li>• Remove damaged/diseased onions</li>
                <li>• Maintain 2-3 outer dry scales</li>
                <li>• Sort by size and quality</li>
              </ul>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <AlertCircle className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Optimal Conditions</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Temperature: 0-4°C</li>
                <li>• Humidity: 65-70%</li>
                <li>• Good ventilation</li>
                <li>• Dark environment</li>
              </ul>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Regular Monitoring</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Weekly quality checks</li>
                <li>• Remove sprouted onions</li>
                <li>• Monitor for pests</li>
                <li>• Check ventilation systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Government Schemes */}
      <section className="mb-16">
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-pink-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Government Schemes & Subsidies</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Available Schemes</h3>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-800">Cold Storage Subsidy</h4>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Active</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Up to 50% subsidy on cold storage construction</p>
                  <p className="text-sm font-medium text-green-600">Eligibility: Small & marginal farmers</p>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-800">Equipment Support</h4>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Active</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Financial assistance for storage equipment</p>
                  <p className="text-sm font-medium text-blue-600">Subsidy: ₹2-5 Lakhs per farmer</p>
                </div>
                
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-800">Training Programs</h4>
                    <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">Ongoing</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Free training on modern storage techniques</p>
                  <p className="text-sm font-medium text-amber-600">Duration: 5-day intensive program</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">How to Apply</h3>
              <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                    <div>
                      <p className="font-medium text-gray-800">Document Preparation</p>
                      <p className="text-sm text-gray-600">Gather land records, Aadhaar, bank details</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                    <div>
                      <p className="font-medium text-gray-800">Online Application</p>
                      <p className="text-sm text-gray-600">Submit application through government portal</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                    <div>
                      <p className="font-medium text-gray-800">Verification</p>
                      <p className="text-sm text-gray-600">Field verification by agriculture officer</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">4</div>
                    <div>
                      <p className="font-medium text-gray-800">Approval & Disbursement</p>
                      <p className="text-sm text-gray-600">Receive subsidy after approval</p>
                    </div>
                  </div>
                </div>
                
                <button className="w-full mt-6 bg-pink-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors">
                  Start Application Process
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI-Powered Shelf Life Prediction */}
      <section>
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-pink-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">AI-Powered Onion Shelf Life Prediction</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Prediction Tool Demo</h3>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Onion Variety</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500">
                      <option>Red Onion</option>
                      <option>White Onion</option>
                      <option>Yellow Onion</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Storage Temperature (°C)</label>
                    <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" placeholder="18" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Humidity (%)</label>
                    <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" placeholder="65" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quality Grade</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500">
                      <option>Grade A (Premium)</option>
                      <option>Grade B (Good)</option>
                      <option>Grade C (Average)</option>
                    </select>
                  </div>
                  
                  <button className="w-full bg-pink-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors">
                    Predict Shelf Life
                  </button>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Prediction Results</h3>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-2">Predicted Shelf Life</h4>
                  <p className="text-3xl font-bold text-green-600">6-8 months</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <span className="text-gray-700">Quality Retention</span>
                    <span className="font-medium text-green-600">92%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <span className="text-gray-700">Optimal Storage Period</span>
                    <span className="font-medium text-blue-600">4-6 months</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <span className="text-gray-700">Market Value Retention</span>
                    <span className="font-medium text-amber-600">85%</span>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h5 className="font-medium text-gray-800 mb-2">AI Recommendations</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Maintain current temperature and humidity levels</li>
                    <li>• Check for sprouting after 4 months</li>
                    <li>• Consider market release in 5-6 months for optimal returns</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};