import React from 'react';
import { Shield, Users, TrendingUp, AlertTriangle, ArrowRight, CheckCircle } from 'lucide-react';

interface HomepageProps {
  onPageChange: (page: string) => void;
}

export const Homepage: React.FC<HomepageProps> = ({ onPageChange }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-800 mb-6">
                BHANDARAN MITRA
              </h1>
              <p className="text-2xl text-pink-600 font-semibold mb-6">
                "Protecting Every Layer, Saving Every Harvest"
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Revolutionary onion storage and management system designed to reduce wastage, 
                support farmers, and stabilize markets through advanced monitoring and 
                intelligent supply chain management.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onPageChange('login')}
                  className="bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Shield className="w-5 h-5" />
                  <span>Login as Admin</span>
                </button>
                <button
                  onClick={() => onPageChange('login')}
                  className="border-2 border-pink-600 text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-pink-50 transition-colors flex items-center justify-center space-x-2"
                >
                  <Users className="w-5 h-5" />
                  <span>Government Login</span>
                </button>
                <button
                  onClick={() => onPageChange('about')}
                  className="text-gray-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-pink-600 to-pink-700 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-16 h-16 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Smart Storage System</h3>
                  <p className="text-gray-600">Advanced monitoring and management</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transforming onion storage and supply chain management to create a sustainable 
              agricultural ecosystem that benefits farmers, consumers, and the economy.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Reduce Wastage</h3>
              <p className="text-gray-600">
                Advanced storage monitoring prevents spoilage and extends shelf life, 
                reducing post-harvest losses by up to 40%.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Support Farmers</h3>
              <p className="text-gray-600">
                Empowering farmers with technology, market insights, and direct access 
                to government schemes and subsidies.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Stabilize Markets</h3>
              <p className="text-gray-600">
                Real-time supply chain visibility helps maintain stable prices and 
                ensures consistent availability across markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Key Features</h2>
            <p className="text-lg text-gray-600">
              Comprehensive tools for modern onion storage and supply chain management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Smart Monitoring</h3>
              <p className="text-sm text-gray-600">Real-time tracking of temperature, humidity, and gas levels</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Emergency Alerts</h3>
              <p className="text-sm text-gray-600">Instant notifications for critical storage conditions</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Market Insights</h3>
              <p className="text-sm text-gray-600">Data-driven market analysis and price predictions</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Farmer Support</h3>
              <p className="text-sm text-gray-600">Access to schemes, subsidies, and best practices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Supply Chain Infographic */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Onion Supply Chain Management</h2>
            <p className="text-lg text-gray-600">
              End-to-end visibility and control over the entire onion supply chain
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">1</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Farm Collection</h3>
                <p className="text-sm text-gray-600">Quality assessment and initial processing</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">2</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Smart Storage</h3>
                <p className="text-sm text-gray-600">Controlled environment with real-time monitoring</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">3</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Quality Control</h3>
                <p className="text-sm text-gray-600">AI-powered shelf life prediction and sorting</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">4</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Market Distribution</h3>
                <p className="text-sm text-gray-600">Optimized delivery to markets and consumers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Impact Statistics</h2>
            <p className="text-lg text-pink-100">
              Measurable results from our onion storage and management system
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">40%</div>
              <p className="text-pink-100">Reduction in Post-Harvest Loss</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">25%</div>
              <p className="text-pink-100">Increase in Farmer Income</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">15%</div>
              <p className="text-pink-100">Market Price Stabilization</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">50K+</div>
              <p className="text-pink-100">Farmers Supported</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};