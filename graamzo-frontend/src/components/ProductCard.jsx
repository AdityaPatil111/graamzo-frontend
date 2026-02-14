import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [showSuccess, setShowSuccess] = useState(false);
  const { id, name, price, originalPrice, discount, rating, reviews, image, badge, category } = product;

  const calculateDiscount = () => {
    if (originalPrice && price) {
      return Math.round(((originalPrice - price) / originalPrice) * 100);
    }
    return discount || 0;
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="product-card relative"
    >
      {/* Success Message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 bg-primary text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2"
          >
            <Check size={18} />
            <span className="font-medium">Added to cart!</span>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Image Container */}
      <div className="relative overflow-hidden group">
        <img
          src={image || 'https://via.placeholder.com/300x300?text=Product'}
          alt={name}
          onClick={() => navigate(`/product/${id}`)}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
        />
        
        {/* Badge */}
        {badge && (
          <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
            {badge}
          </div>
        )}

        {/* Wishlist Button */}
        <button className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all">
          <Heart size={18} className="text-secondary hover:text-red-500 hover:fill-red-500 transition-colors" />
        </button>

        {/* Quick Add Button - Shows on Hover */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={handleQuickAdd}
            className="w-full bg-white hover:bg-primary hover:text-white text-secondary font-semibold py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors"
          >
            <ShoppingCart size={18} />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{category}</p>

        {/* Product Name */}
        <h3 
          onClick={() => navigate(`/product/${id}`)}
          className="font-semibold text-secondary mb-2 line-clamp-2 hover:text-primary transition-colors cursor-pointer"
        >
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium text-secondary">{rating || '4.5'}</span>
          </div>
          <span className="text-xs text-gray-400">({reviews || '0'})</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xl font-bold text-primary">₹{price}</span>
          {originalPrice && (
            <>
              <span className="text-sm text-gray-400 line-through">₹{originalPrice}</span>
              <span className="text-xs text-green-600 font-semibold">
                ({calculateDiscount()}% OFF)
              </span>
            </>
          )}
        </div>

        {/* Add to Cart Button */}
        <button 
          onClick={handleQuickAdd}
          className="btn-primary w-full flex items-center justify-center space-x-2"
        >
          <ShoppingCart size={18} />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
