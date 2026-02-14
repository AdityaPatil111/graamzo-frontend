import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const navigate = useNavigate();
  const { getCartItemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartItemCount = getCartItemCount();

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Add search functionality here
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <button onClick={() => navigate('/')} className="flex items-center space-x-2">
              <div className="bg-primary text-white font-bold text-2xl px-4 py-2 rounded-lg">
                G
              </div>
              <div className="hidden md:flex flex-col">
                <span className="text-2xl font-bold text-primary">Graamzo</span>
                <span className="text-xs text-secondary italic">Right from roots</span>
              </div>
            </button>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for authentic products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </form>
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center space-x-6">
            {/* Orders/Cart */}
            <button 
              onClick={() => navigate('/cart')}
              className="hidden md:flex flex-col items-center group"
            >
              <div className="relative">
                <ShoppingBag className="text-secondary group-hover:text-primary transition-colors" size={24} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="text-xs text-secondary mt-1 group-hover:text-primary transition-colors">Cart</span>
            </button>

            {/* Profile */}
            <button className="hidden md:flex flex-col items-center group">
              <User className="text-secondary group-hover:text-primary transition-colors" size={24} />
              <span className="text-xs text-secondary mt-1 group-hover:text-primary transition-colors">Profile</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-secondary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <button 
              onClick={() => {
                navigate('/cart');
                setIsMenuOpen(false);
              }}
              className="flex items-center justify-between w-full py-2 text-secondary hover:text-primary transition-colors"
            >
              <div className="flex items-center space-x-3">
                <ShoppingBag size={20} />
                <span>My Cart</span>
              </div>
              {cartItemCount > 0 && (
                <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button className="flex items-center space-x-3 w-full py-2 text-secondary hover:text-primary transition-colors">
              <User size={20} />
              <span>My Profile</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
