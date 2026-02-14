import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { XCircle, RefreshCw, Home, HelpCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const OrderFailure = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const orderData = location.state || {
    paymentMethod: 'Unknown',
    orderTotal: 0,
  };

  const commonIssues = [
    {
      icon: AlertTriangle,
      title: 'Insufficient Balance',
      description: 'Please check if you have sufficient funds in your account',
    },
    {
      icon: AlertTriangle,
      title: 'Payment Timeout',
      description: 'Transaction took too long to complete',
    },
    {
      icon: AlertTriangle,
      title: 'Bank Declined',
      description: 'Your bank may have declined the transaction for security reasons',
    },
    {
      icon: AlertTriangle,
      title: 'Network Issue',
      description: 'Poor internet connection during payment',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          {/* Failure Icon */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-red-100 rounded-full mb-4"
            >
              <XCircle size={64} className="text-red-600" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-bold text-secondary mb-3"
            >
              Payment Failed
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-700 mb-2"
            >
              Oops! Something went wrong with your payment
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-600"
            >
              Don't worry, your money is safe. No amount has been deducted.
            </motion.p>
          </div>

          {/* Failure Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 mb-6"
          >
            <div className="text-center mb-6 pb-6 border-b">
              <p className="text-sm text-gray-600 mb-2">Transaction Status</p>
              <p className="text-2xl font-bold text-red-600">FAILED</p>
            </div>

            {/* Transaction Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-600 mb-1">Payment Method</p>
                <p className="font-semibold text-secondary">{orderData.paymentMethod}</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-600 mb-1">Amount</p>
                <p className="font-semibold text-secondary text-xl">₹{orderData.orderTotal.toFixed(2)}</p>
              </div>
            </div>

            {/* Error Message */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-800 text-center">
                ⚠️ Your payment could not be processed. Please try again or use a different payment method.
              </p>
            </div>
          </motion.div>

          {/* Common Issues */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-2xl shadow-xl p-8 mb-6"
          >
            <h2 className="text-xl font-bold text-secondary mb-4 flex items-center space-x-2">
              <HelpCircle className="text-primary" size={24} />
              <span>Common Reasons for Payment Failure</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {commonIssues.map((issue, index) => {
                const Icon = issue.icon;
                return (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Icon className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="font-semibold text-secondary text-sm">{issue.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{issue.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Suggested Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-r from-primary/10 to-accent/30 rounded-2xl p-8 mb-6"
          >
            <h2 className="text-xl font-bold text-secondary mb-4">What You Can Do</h2>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  1
                </div>
                <p className="text-gray-700">
                  Check your internet connection and try the payment again
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  2
                </div>
                <p className="text-gray-700">
                  Verify that you have sufficient balance in your account
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  3
                </div>
                <p className="text-gray-700">
                  Try using a different payment method (UPI, Card, Net Banking, or COD)
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  4
                </div>
                <p className="text-gray-700">
                  Contact your bank if the issue persists
                </p>
              </li>
            </ul>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => navigate('/checkout')}
              className="flex-1 btn-primary py-4 text-lg flex items-center justify-center space-x-2"
            >
              <RefreshCw size={20} />
              <span>Retry Payment</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 btn-secondary py-4 text-lg flex items-center justify-center space-x-2"
            >
              <Home size={20} />
              <span>Back to Home</span>
            </button>
          </motion.div>

          {/* Help Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center mt-8"
          >
            <p className="text-gray-600 mb-3">Need help? We're here for you!</p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
              <a
                href="mailto:graamzo.org@gmail.com"
                className="text-primary hover:text-primary/80 font-medium flex items-center space-x-2"
              >
                <span>📧 graamzo.org@gmail.com</span>
              </a>
              <a
                href="tel:+919876543210"
                className="text-primary hover:text-primary/80 font-medium flex items-center space-x-2"
              >
                <span>📞 +91 98765 43210</span>
              </a>
            </div>
          </motion.div>

          {/* Reassurance Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6 text-center"
          >
            <p className="text-sm text-green-800">
              ✅ Your cart items are still saved. You can complete your order anytime!
            </p>
          </motion.div>

          {/* Trust Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-center mt-8 p-6 bg-white rounded-xl shadow-md"
          >
            <p className="text-gray-700 mb-2">
              We value your trust and are committed to providing a secure shopping experience.
            </p>
            <p className="text-primary font-semibold italic">
              "Thank you for choosing Graamzo - Supporting rural artisans, one order at a time! 🌾"
            </p>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderFailure;
