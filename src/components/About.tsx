import React from 'react';
import { Shield, Users, Target, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About Bhandaran Mitra</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Revolutionizing onion storage and supply chain management through innovative technology 
          and comprehensive farmer support systems.
        </p>
      </div>

      {/* Project Background */}
      <section className="mb-16">
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Project Background</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Bhandaran Mitra was conceived to address the critical challenges in India's onion supply chain. 
                With post-harvest losses reaching up to 40% and frequent price volatility affecting both farmers 
                and consumers, there was an urgent need for a comprehensive storage and management solution.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our system integrates advanced IoT sensors, AI-powered analytics, and government policy frameworks 
                to create a holistic approach to onion storage management. By providing real-time monitoring, 
                predictive analytics, and direct access to government schemes, we empower farmers with the tools 
                they need to maximize their harvest value.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The project represents a significant step towards achieving sustainable agriculture and food security 
                in India, while ensuring fair prices for both producers and consumers.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-6 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Mission Statement</h3>
                <p className="text-gray-600">"Protecting Every Layer, Saving Every Harvest"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Onion Storage is Important */}
      <section className="mb-16">
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Onion Storage is Critical</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Economic Impact</h3>
              <p className="text-gray-600">
                Onions are a ₹50,000+ crore industry in India. Proper storage can increase farmer income 
                by 25-30% through reduced wastage and better market timing.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Food Security</h3>
              <p className="text-gray-600">
                Onions are essential in Indian cuisine. Stable storage ensures year-round availability 
                and prevents supply shortages that lead to price spikes.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Farmer Welfare</h3>
              <p className="text-gray-600">
                Proper storage infrastructure empowers farmers to sell at optimal times, 
                reducing dependency on middlemen and increasing profit margins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="mb-16">
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Team Sanrakshaks</h2>
          <div className="text-center mb-8">
            <p className="text-lg text-gray-600">
              Led by visionary leadership and driven by a passion for agricultural innovation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Leader */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-pink-600 to-pink-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">AR</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Aryan Roy</h3>
              <p className="text-pink-600 font-medium mb-2">Team Leader & Project Architect</p>
              <p className="text-gray-600 text-sm">
                Visionary leader with expertise in agricultural technology and supply chain management. 
                Passionate about leveraging technology for farmer empowerment.
              </p>
            </div>
            
            {/* Team Members */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Technical Team</h3>
              <p className="text-blue-600 font-medium mb-2">IoT & AI Specialists</p>
              <p className="text-gray-600 text-sm">
                Expert developers and engineers specializing in IoT sensors, machine learning, 
                and agricultural data analytics.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Advisory Board</h3>
              <p className="text-green-600 font-medium mb-2">Agriculture & Policy Experts</p>
              <p className="text-gray-600 text-sm">
                Seasoned professionals from agriculture, government policy, and rural development 
                providing strategic guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Goals */}
      <section>
        <div className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-xl p-8 border border-pink-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Our Vision & Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Vision 2030</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">Reduce post-harvest onion losses to less than 10% nationally</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">Establish 1000+ smart storage facilities across India</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">Support 100,000+ farmers with technology and training</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">Achieve 90% price stability in onion markets</p>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Core Values</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Innovation</p>
                    <p className="text-sm text-gray-600">Cutting-edge technology for agriculture</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Farmer-Centric</p>
                    <p className="text-sm text-gray-600">Solutions designed for and with farmers</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Sustainability</p>
                    <p className="text-sm text-gray-600">Environmentally responsible practices</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Excellence</p>
                    <p className="text-sm text-gray-600">Commitment to quality and results</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};