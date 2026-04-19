import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex-1">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">Get in Touch</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We'd love to hear from you. Please fill out this form or use our contact details below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <div className="order-2 lg:order-1 space-y-10">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-50 p-3 rounded-xl mr-4 flex-shrink-0">
                  <MapPin size={24} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1">Our Location</h4>
                  <p className="text-gray-600">123 Commerce Blvd, Suite 456<br />New York, NY 10001, USA</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-50 p-3 rounded-xl mr-4 flex-shrink-0">
                  <Mail size={24} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1">Email Us</h4>
                  <p className="text-gray-600">hello@luminastore.com<br />support@luminastore.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-50 p-3 rounded-xl mr-4 flex-shrink-0">
                  <Phone size={24} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1">Call Us</h4>
                  <p className="text-gray-600">+1 (555) 123-4567<br />Mon-Fri from 8am to 5pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-64 bg-gray-200 rounded-3xl overflow-hidden relative border border-gray-100">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
              <MapPin size={48} className="mb-2 text-gray-400" />
              <p className="font-semibold text-sm">Google Maps Integration</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="order-1 lg:order-2 bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Doe"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea 
                rows="4" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-gray-900 text-white py-4 rounded-xl font-semibold flex items-center justify-center hover:bg-blue-600 transition-colors shadow-lg hover:shadow-xl"
            >
              Send Message
              <Send size={18} className="ml-2" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
