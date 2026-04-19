import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsDrawerOpen } = useCart();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-2xl font-bold tracking-tighter text-gray-900">
                LUMINA
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">Home</Link>
              <Link to="/products" className="text-gray-600 hover:text-gray-900 transition-colors">Shop</Link>
              <Link to="/services" className="text-gray-600 hover:text-gray-900 transition-colors">Services</Link>
              <Link to="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</Link>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4 sm:space-x-6">
              <button className="text-gray-600 hover:text-gray-900 transition-colors hover:scale-110 transform">
                <Search size={22} strokeWidth={1.5} />
              </button>
              
              <button 
                className="text-gray-600 hover:text-gray-900 transition-colors relative hover:scale-110 transform"
                onClick={() => setIsDrawerOpen(true)}
              >
                <ShoppingCart size={22} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-blue-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button 
                className="md:hidden text-gray-600 hover:text-gray-900 transition-colors"
                onClick={toggleMobileMenu}
              >
                {isMobileMenuOpen ? <X size={24} strokeWidth={1.5}/> : <Menu size={24} strokeWidth={1.5}/>}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-gray-100 bg-white"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              <Link to="/" onClick={toggleMobileMenu} className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Home</Link>
              <Link to="/products" onClick={toggleMobileMenu} className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Shop</Link>
              <Link to="/services" onClick={toggleMobileMenu} className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Services</Link>
              <Link to="/contact" onClick={toggleMobileMenu} className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
