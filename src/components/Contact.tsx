import React from 'react';
import { Phone, Mail, MapPin, Clock, AlertTriangle, Users } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Get in touch with our support team for assistance, emergency situations, 
          or general inquiries about Bhandaran Mitra services.
        </p>
      </div>

      {/* Emergency Helpline */}
      <section className="mb-12">
        <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Emergency Helpline</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 border border-red-200">
              <div className="flex items-center space-x-3 mb-3">
                <Phone className="w-5 h-5 text-red-600" />
                <h3 className="font-semibold text-gray-800">24/7 Emergency</h3>
              </div>
              <p className="text-2xl font-bold text-red-600 mb-2">8478817455</p>
              <p className="text-sm text-gray-600">For critical storage emergencies and immediate technical support</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 border border-red-200">
              <div className="flex items-center space-x-3 mb-3">
                <Mail className="w-5 h-5 text-red-600" />
                <h3 className="font-semibold text-gray-800">Emergency Email</h3>
              </div>
              <p className="text-lg font-bold text-red-600 mb-2">emergency@bhandaranmitra.gov.in</p>
              <p className="text-sm text-gray-600">Urgent technical issues and crisis management</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 border border-red-200">
              <div className="flex items-center space-x-3 mb-3">
                <Clock className="w-5 h-5 text-red-600" />
                <h3 className="font-semibold text-gray-800">Response Time</h3>
              </div>
              <p className="text-lg font-bold text-red-600 mb-2">&lt; 15 minutes</p>
              <p className="text-sm text-gray-600">Average emergency response time for critical issues</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" 
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" 
                  placeholder="Enter your phone number"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" 
                placeholder="Enter your email address"
              />
            </div>
            
            <div>
              <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select
                id="contact-subject"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
              >
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Farmer Registration</option>
                <option>Government Partnership</option>
                <option>Training Programs</option>
                <option>Subsidy Information</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea 
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" 
                placeholder="Please describe your inquiry or issue in detail..."
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-8">
          {/* Government & Admin Support */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Government & Admin Support</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Admin Support</h4>
                  <p className="text-gray-600">admin@bhandaranmitra.gov.in</p>
                  <p className="text-sm text-gray-500">For administrative queries and system access</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Government Relations</h4>
                  <p className="text-gray-600">govt@bhandaranmitra.gov.in</p>
                  <p className="text-sm text-gray-500">For policy matters and government partnerships</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Farmer Support</h4>
                  <p className="text-gray-600">farmers@bhandaranmitra.gov.in</p>
                  <p className="text-sm text-gray-500">For farmer registration and support services</p>
                </div>
              </div>
            </div>
          </div>

          {/* Office Information */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Office Information</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-pink-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800"></h4>
                  <p className="text-gray-600">
                    Bhandaran Mitra <br />
                   
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-pink-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">General Helpline</h4>
                  <p className="text-gray-600">+91-11-2345-6789</p>
                  <p className="text-sm text-gray-500">Mon-Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-pink-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">General Inquiries</h4>
                  <p className="text-gray-600">info@bhandaranmitra.gov.in</p>
                  <p className="text-sm text-gray-500">Response within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Regional Offices */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Regional Offices</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-800">North Region</h4>
                <p className="text-sm text-gray-600">Punjab, Haryana, UP</p>
                <p className="text-sm text-pink-600">+91-11-2345-6790</p>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-800">West Region</h4>
                <p className="text-sm text-gray-600">Maharashtra, Gujarat</p>
                <p className="text-sm text-pink-600">+91-22-2345-6791</p>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-800">South Region</h4>
                <p className="text-sm text-gray-600">Karnataka, Tamil Nadu</p>
                <p className="text-sm text-pink-600">+91-80-2345-6792</p>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-800">East Region</h4>
                <p className="text-sm text-gray-600">West Bengal, Odisha</p>
                <p className="text-sm text-pink-600">+91-33-2345-6793</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};