import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  CheckCircle, Package, Truck, Home, Download, 
  Share2, Calendar, MapPin, CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Confetti from 'react-confetti';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const orderData = location.state || {
    paymentMethod: 'Cash on Delivery',
    orderId: 'GRZ' + Date.now(),
    orderTotal: 0,
  };

  useEffect(() => {
    // Stop confetti after 5 seconds
    const timer = setTimeout(() => setShowConfetti(false), 5000);

    // Update window size for confetti
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}

      <Header />

      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          {/* Success Icon */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-4"
            >
              <CheckCircle size={64} className="text-green-600" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-bold text-secondary mb-3"
            >
              Order Placed Successfully! 🎉
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-700 mb-2"
            >
              Thank you for supporting rural artisans!
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-primary font-bold italic"
            >
              "From our roots to your table, spreading authentic flavors with every order! 🌾"
            </motion.p>
          </div>

          {/* Order Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 mb-6"
          >
            {/* Order ID */}
            <div className="text-center mb-6 pb-6 border-b">
              <p className="text-sm text-gray-600 mb-2">Order ID</p>
              <p className="text-3xl font-bold text-primary tracking-wider">{orderData.orderId}</p>
              <button className="mt-3 text-sm text-primary hover:text-primary/80 font-medium flex items-center space-x-1 mx-auto">
                <Download size={16} />
                <span>Download Invoice</span>
              </button>
            </div>

            {/* Order Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <CreditCard className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Payment Method</p>
                  <p className="font-semibold text-secondary">{orderData.paymentMethod}</p>
                  <p className="text-xs text-green-600 mt-1">✓ Payment Confirmed</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Package className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Order Total</p>
                  <p className="font-semibold text-secondary text-xl">₹{orderData.orderTotal.toFixed(2)}</p>
                  <p className="text-xs text-gray-500 mt-1">Inc. all taxes</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Calendar className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Estimated Delivery</p>
                  <p className="font-semibold text-secondary">{formatDate(estimatedDelivery)}</p>
                  <p className="text-xs text-gray-500 mt-1">5-7 business days</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Truck className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Tracking Status</p>
                  <p className="font-semibold text-secondary">Order Confirmed</p>
                  <p className="text-xs text-primary mt-1 cursor-pointer hover:underline">
                    Track your order →
                  </p>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div className="bg-gradient-to-r from-primary/5 to-accent/20 rounded-xl p-6">
              <h3 className="font-bold text-secondary mb-4 flex items-center space-x-2">
                <Truck className="text-primary" size={20} />
                <span>What's Next?</span>
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-secondary">Order Confirmed</p>
                    <p className="text-xs text-gray-600">Your order has been received</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <Package size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-600">Being Packed</p>
                    <p className="text-xs text-gray-500">Our artisans are preparing your order</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-600">On the Way</p>
                    <p className="text-xs text-gray-500">We'll notify you when it's shipped</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <Home size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-600">Delivered</p>
                    <p className="text-xs text-gray-500">Expected by {formatDate(estimatedDelivery)}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Catchy Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-r from-primary to-green-600 text-white rounded-2xl p-8 mb-6 text-center"
          >
            <h2 className="text-2xl font-bold mb-3">Every Purchase Makes a Difference! 💚</h2>
            <p className="text-lg mb-4">
              Your order supports <span className="font-bold">500+ rural women artisans</span> and their families.
            </p>
            <p className="text-accent font-semibold text-xl italic">
              "Together, we're building a sustainable future, one authentic product at a time!"
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => navigate('/')}
              className="flex-1 btn-primary py-4 text-lg flex items-center justify-center space-x-2"
            >
              <Home size={20} />
              <span>Continue Shopping</span>
            </button>
            <button
              onClick={() => navigate('/orders')}
              className="flex-1 btn-secondary py-4 text-lg flex items-center justify-center space-x-2"
            >
              <Package size={20} />
              <span>View My Orders</span>
            </button>
          </motion.div>

          {/* Share Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-center mt-8"
          >
            <p className="text-gray-600 mb-3">Love our authentic products? Share the joy!</p>
            <button className="text-primary hover:text-primary/80 font-medium flex items-center space-x-2 mx-auto">
              <Share2 size={18} />
              <span>Share with Friends</span>
            </button>
          </motion.div>

          {/* Email Confirmation Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6 text-center"
          >
            <p className="text-sm text-blue-800">
              📧 A confirmation email has been sent to your registered email address with order details.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderSuccess;
