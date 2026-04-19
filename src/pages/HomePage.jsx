import React from 'react';
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const MOCK_PRODUCTS = [
  {
    id: 'p1',
    name: 'iPhone 15 Pro Max - Blue Titanium',
    category: 'Apple',
    price: 1199.00,
    originalPrice: 1299.00,
    rating: 4.9,
    reviews: 2450,
    discount: 8,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S24 Ultra 5G',
    category: 'Samsung',
    price: 1299.99,
    rating: 4.8,
    reviews: 1840,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p3',
    name: 'Google Pixel 8 Pro - Obsidian',
    category: 'Google',
    price: 999.00,
    rating: 4.7,
    reviews: 920,
    image: 'data:image/jpeg;base64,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',
  },
  {
    id: 'p4',
    name: 'OnePlus 12 - Silky Black',
    category: 'OnePlus',
    price: 799.00,
    originalPrice: 899.00,
    rating: 4.6,
    reviews: 560,
    discount: 11,
    image: 'data:image/jpeg;base64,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',
  }
];

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-gray-100 -z-10"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 md:space-y-8">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold tracking-wide">
              New Collection 2026
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Lifestyle</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Discover our curated selection of premium products designed to bring style, utility, and joy to your everyday life.
            </p>
            <div className="flex sm:flex-row flex-col gap-4">
              <Link 
                to="/products" 
                className="inline-flex justify-center items-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors shadow-lg hover:shadow-xl group"
              >
                Shop Now
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/services" 
                className="inline-flex justify-center items-center px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div className="flex-1 relative w-full h-[300px] md:h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80" 
              alt="Fashion model with shopping bags" 
              className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <ShieldCheck size={24} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Secure Checkout</p>
                <p className="text-xs text-gray-500">100% Protected</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">Shop by Category</h2>
            <Link to="/products" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { title: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=80' },
              { title: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80' },
              { title: 'Home & Living', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=400&q=80' },
              { title: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80' },
            ].map((cat) => (
              <Link key={cat.title} to="/products" className="group relative h-40 md:h-56 rounded-2xl overflow-hidden shadow-sm">
                <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-white font-bold text-lg md:text-xl tracking-wide">{cat.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-8 text-center sm:text-left">Trending Now</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 mb-10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-12">Why Choose Lumina</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                <Truck size={32} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Free Delivery</h3>
              <p className="text-gray-500 text-sm">On all orders above $50</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                <ShieldCheck size={32} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Secure Payment</h3>
              <p className="text-gray-500 text-sm">100% Protected Payments</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                <RefreshCw size={32} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Easy Returns</h3>
              <p className="text-gray-500 text-sm">30 Days Return Policy</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                <Clock size={32} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-500 text-sm">Dedicated friendly support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
