import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Headphones, Package, CreditCard } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: <Truck size={40} className="text-blue-600" />,
      title: "Fast Delivery",
      description: "Get your orders delivered to your doorstep within 2-3 business days. We partner with the best courier services."
    },
    {
      icon: <ShieldCheck size={40} className="text-blue-600" />,
      title: "Secure Payment",
      description: "Our payment gateways are encrypted and secure. We accept all major credit cards and digital wallets."
    },
    {
      icon: <RefreshCw size={40} className="text-blue-600" />,
      title: "Easy Returns",
      description: "Not satisfied? Return your product within 30 days of purchase for a full refund. No questions asked."
    },
    {
      icon: <Headphones size={40} className="text-blue-600" />,
      title: "24/7 Support",
      description: "Our dedicated support team is available round the clock to assist you with any queries or issues."
    },
    {
      icon: <Package size={40} className="text-blue-600" />,
      title: "Gift Packaging",
      description: "Make your loved ones feel special with our premium gift packaging and personalized message options."
    },
    {
      icon: <CreditCard size={40} className="text-blue-600" />,
      title: "Flexible EMI",
      description: "Buy now and pay later. Enjoy flexible EMI options on all major credit cards for orders above $500."
    }
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex-1">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">Our Premium Services</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We pride ourselves on providing exceptional service to make your shopping experience seamless and enjoyable.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group"
          >
            <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
