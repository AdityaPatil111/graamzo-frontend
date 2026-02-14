import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingBag,
  Tag,
  TrendingUp,
  Check,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Mock coupon codes
  const validCoupons = {
    WELCOME10: { discount: 10, type: 'percentage', minOrder: 0 },
    SAVE50: { discount: 50, type: 'fixed', minOrder: 500 },
    GRAAMZO20: { discount: 20, type: 'percentage', minOrder: 300 },
  };

  // Calculate totals
  const subtotal = getCartTotal();
  const shippingCharges = subtotal >= 499 ? 0 : 40;
  const discount = appliedCoupon
    ? appliedCoupon.type === 'percentage'
      ? (subtotal * appliedCoupon.discount) / 100
      : appliedCoupon.discount
    : 0;
  const total = subtotal - discount + shippingCharges;

  const handleApplyCoupon = () => {
    setCouponError('');
    const coupon = validCoupons[couponCode.toUpperCase()];

    if (!coupon) {
      setCouponError('Invalid coupon code');
      return;
    }

    if (subtotal < coupon.minOrder) {
      setCouponError(`Minimum order value ₹${coupon.minOrder} required`);
      return;
    }

    setAppliedCoupon(coupon);
    setCouponCode('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  const handleQuantityChange = (productId, change) => {
    const item = cartItems.find((item) => item.id === productId);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity >= 1 && newQuantity <= 10) {
        updateQuantity(productId, newQuantity);
      }
    }
  };

  const handleCheckout = () => {
    // Navigate to checkout page (to be created)
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto text-center"
          >
            <div className="bg-white rounded-2xl shadow-lg p-12">
              <div className="mb-6">
                <ShoppingCart size={80} className="mx-auto text-gray-300" />
              </div>
              <h2 className="text-2xl font-bold text-secondary mb-3">Your Cart is Empty</h2>
              <p className="text-gray-600 mb-6">
                Looks like you haven't added any products yet. Start shopping to fill your cart!
              </p>
              <button onClick={() => navigate('/')} className="btn-primary w-full">
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-secondary hover:text-primary transition-colors mb-3"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Continue Shopping</span>
            </button>
            <h1 className="text-3xl font-bold text-secondary">Shopping Cart</h1>
            <p className="text-gray-600 mt-1">{cartItems.length} items in your cart</p>
          </div>
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 font-medium flex items-center space-x-2"
          >
            <Trash2 size={18} />
            <span>Clear Cart</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="p-4 sm:p-6">
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div
                        className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden cursor-pointer"
                        onClick={() => navigate(`/product/${item.id}`)}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3
                              onClick={() => navigate(`/product/${item.id}`)}
                              className="font-semibold text-lg text-secondary hover:text-primary cursor-pointer mb-1"
                            >
                              {item.name}
                            </h3>
                            <p className="text-sm text-gray-500">{item.category}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline space-x-2 mb-4">
                          <span className="text-xl font-bold text-primary">₹{item.price}</span>
                          {item.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              ₹{item.originalPrice}
                            </span>
                          )}
                        </div>

                        {/* Quantity Selector */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border-2 border-gray-300 rounded-lg">
                            <button
                              onClick={() => handleQuantityChange(item.id, -1)}
                              disabled={item.quantity <= 1}
                              className="px-3 py-1 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="px-4 py-1 font-semibold border-x-2 border-gray-300 min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(item.id, 1)}
                              disabled={item.quantity >= 10}
                              className="px-3 py-1 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Plus size={16} />
                            </button>
                          </div>

                          {/* Item Total */}
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Item Total</p>
                            <p className="text-xl font-bold text-secondary">
                              ₹{item.price * item.quantity}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-secondary mb-6 flex items-center space-x-2">
                <ShoppingBag size={24} />
                <span>Order Summary</span>
              </h2>

              {/* Coupon Code */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Have a coupon code?
                </label>
                {!appliedCoupon ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                      className="flex-grow px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                    />
                    <button onClick={handleApplyCoupon} className="btn-primary px-6">
                      Apply
                    </button>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-green-700">
                      <Check size={18} />
                      <span className="font-medium">
                        {appliedCoupon.type === 'percentage'
                          ? `${appliedCoupon.discount}% OFF`
                          : `₹${appliedCoupon.discount} OFF`}
                      </span>
                    </div>
                    <button onClick={handleRemoveCoupon} className="text-red-600 hover:text-red-700">
                      <X size={18} />
                    </button>
                  </div>
                )}
                {couponError && (
                  <p className="text-sm text-red-600 mt-2 flex items-center space-x-1">
                    <X size={14} />
                    <span>{couponError}</span>
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-green-600">
                    <span className="flex items-center space-x-1">
                      <Tag size={16} />
                      <span>Discount</span>
                    </span>
                    <span className="font-semibold">-₹{discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-700">
                  <span className="flex items-center space-x-1">
                    <TrendingUp size={16} />
                    <span>Shipping</span>
                  </span>
                  <span className="font-semibold">
                    {shippingCharges === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `₹${shippingCharges}`
                    )}
                  </span>
                </div>

                {subtotal < 499 && (
                  <p className="text-xs text-gray-600 bg-accent/30 p-2 rounded">
                    Add ₹{(499 - subtotal).toFixed(2)} more for FREE shipping!
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-semibold text-secondary">Total</span>
                <span className="text-2xl font-bold text-primary">₹{total.toFixed(2)}</span>
              </div>

              {/* Checkout Button */}
              <button onClick={handleCheckout} className="btn-primary w-full py-4 text-lg mb-4">
                Proceed to Checkout
              </button>

              {/* Continue Shopping */}
              <button
                onClick={() => navigate('/')}
                className="w-full text-center text-secondary hover:text-primary transition-colors font-medium"
              >
                Continue Shopping
              </button>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Check size={16} className="text-green-600" />
                  <span>100% Secure Payments</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Check size={16} className="text-green-600" />
                  <span>Easy Returns & Refunds</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Check size={16} className="text-green-600" />
                  <span>Authentic Products</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Suggested Coupons */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-secondary mb-4 flex items-center space-x-2">
            <Tag size={20} className="text-primary" />
            <span>Available Offers</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 hover:border-primary transition-colors">
              <p className="font-bold text-primary mb-1">WELCOME10</p>
              <p className="text-sm text-gray-600">Get 10% OFF on your order</p>
            </div>
            <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 hover:border-primary transition-colors">
              <p className="font-bold text-primary mb-1">SAVE50</p>
              <p className="text-sm text-gray-600">₹50 OFF on orders above ₹500</p>
            </div>
            <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 hover:border-primary transition-colors">
              <p className="font-bold text-primary mb-1">GRAAMZO20</p>
              <p className="text-sm text-gray-600">20% OFF on orders above ₹300</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
