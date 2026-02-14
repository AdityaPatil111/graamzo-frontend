import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  MapPin,
  CreditCard,
  Wallet,
  Banknote,
  ChevronRight,
  Plus,
  Edit2,
  Check,
  AlertCircle,
  Package,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  
  // Redirect if cart is empty
  React.useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: 'Sarvesh Kumar',
      phone: '+91 9876543210',
      addressLine1: 'Shop No. 12, Gandhi Market',
      addressLine2: 'Near Railway Station',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      type: 'Home',
      isDefault: true,
    },
  ]);

  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    type: 'Home',
  });

  // Calculate totals
  const subtotal = getCartTotal();
  const discount = 0; // From cart page coupon
  const shippingCharges = subtotal >= 499 ? 0 : 40;
  const total = subtotal - discount + shippingCharges;

  const paymentMethods = [
    {
      id: 'razorpay',
      name: 'Credit / Debit / ATM Card',
      icon: CreditCard,
      description: 'Visa, Mastercard, RuPay and more',
      badge: 'Popular',
    },
    {
      id: 'upi',
      name: 'UPI',
      icon: Wallet,
      description: 'Google Pay, PhonePe, Paytm & more',
      badge: 'Fastest',
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: Banknote,
      description: 'All major banks supported',
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: Package,
      description: 'Pay when you receive',
      badge: 'Trusted',
    },
  ];

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    const newAddr = {
      id: addresses.length + 1,
      ...newAddress,
      isDefault: addresses.length === 0,
    };
    setAddresses([...addresses, newAddr]);
    setSelectedAddress(newAddr.id);
    setShowAddressForm(false);
    setNewAddress({
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      type: 'Home',
    });
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert('Please select a delivery address');
      return;
    }

    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    setIsProcessing(true);

    if (selectedPayment === 'cod') {
      // COD - Direct success
      setTimeout(() => {
        clearCart();
        navigate('/order-success', { 
          state: { 
            paymentMethod: 'Cash on Delivery',
            orderId: 'GRZ' + Date.now(),
            orderTotal: total,
          } 
        });
      }, 1500);
    } else {
      // Payment Gateway
      alert(`🔄 Redirecting to payment gateway...\n\nPayment Method: ${paymentMethods.find(p => p.id === selectedPayment)?.name}`);
      
      setTimeout(() => {
        // Simulate payment processing
        alert('💳 Processing payment...\n\nPlease wait...');
        
        setTimeout(() => {
          // Random success/failure for demo (90% success rate)
          const isSuccess = Math.random() > 0.1;
          
          if (isSuccess) {
            clearCart();
            navigate('/order-success', { 
              state: { 
                paymentMethod: paymentMethods.find(p => p.id === selectedPayment)?.name,
                orderId: 'GRZ' + Date.now(),
                orderTotal: total,
              } 
            });
          } else {
            navigate('/order-failure', {
              state: {
                paymentMethod: paymentMethods.find(p => p.id === selectedPayment)?.name,
                orderTotal: total,
              }
            });
          }
        }, 2000);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            {['Address', 'Payment', 'Review'].map((step, index) => (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      currentStep > index + 1
                        ? 'bg-green-500 text-white'
                        : currentStep === index + 1
                        ? 'bg-primary text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {currentStep > index + 1 ? <Check size={20} /> : index + 1}
                  </div>
                  <span className="text-xs mt-1 font-medium text-secondary">{step}</span>
                </div>
                {index < 2 && (
                  <div
                    className={`h-1 w-16 rounded transition-all ${
                      currentStep > index + 1 ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Delivery Address */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-secondary flex items-center space-x-2">
                  <MapPin className="text-primary" size={24} />
                  <span>Delivery Address</span>
                </h2>
                {!showAddressForm && (
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="flex items-center space-x-2 text-primary hover:text-primary/80 font-medium"
                  >
                    <Plus size={18} />
                    <span>Add New</span>
                  </button>
                )}
              </div>

              {/* Address Form */}
              <AnimatePresence>
                {showAddressForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleAddressSubmit}
                    className="mb-6 p-4 bg-gray-50 rounded-lg border-2 border-primary/20"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={newAddress.name}
                          onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={newAddress.phone}
                          onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-secondary mb-2">
                        Address Line 1 *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAddress.addressLine1}
                        onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="House No., Building, Street"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-secondary mb-2">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        value={newAddress.addressLine2}
                        onChange={(e) => setNewAddress({ ...newAddress, addressLine2: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Area, Locality"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={newAddress.city}
                          onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                          State *
                        </label>
                        <input
                          type="text"
                          required
                          value={newAddress.state}
                          onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          required
                          value={newAddress.pincode}
                          onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          maxLength="6"
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-secondary mb-2">
                        Address Type
                      </label>
                      <div className="flex space-x-4">
                        {['Home', 'Office', 'Other'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setNewAddress({ ...newAddress, type })}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${
                              newAddress.type === type
                                ? 'bg-primary text-white'
                                : 'bg-gray-200 text-secondary hover:bg-gray-300'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button type="submit" className="btn-primary flex-1">
                        Save Address
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddressForm(false)}
                        className="btn-secondary flex-1"
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Saved Addresses */}
              <div className="space-y-3">
                {addresses.map((address) => (
                  <div
                    key={address.id}
                    onClick={() => setSelectedAddress(address.id)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedAddress === address.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div
                          className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedAddress === address.id
                              ? 'border-primary bg-primary'
                              : 'border-gray-300'
                          }`}
                        >
                          {selectedAddress === address.id && <Check size={14} className="text-white" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-bold text-secondary">{address.name}</span>
                            <span className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded">
                              {address.type}
                            </span>
                            {address.isDefault && (
                              <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded font-medium">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-gray-700 text-sm mb-1">{address.phone}</p>
                          <p className="text-gray-600 text-sm">
                            {address.addressLine1}, {address.addressLine2 && `${address.addressLine2}, `}
                            {address.city}, {address.state} - {address.pincode}
                          </p>
                        </div>
                      </div>
                      <button className="text-primary hover:text-primary/80">
                        <Edit2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Payment Options */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-secondary mb-4 flex items-center space-x-2">
                <CreditCard className="text-primary" size={24} />
                <span>Payment Method</span>
              </h2>

              <div className="space-y-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <div
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedPayment === method.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedPayment === method.id
                              ? 'border-primary bg-primary'
                              : 'border-gray-300'
                          }`}
                        >
                          {selectedPayment === method.id && <Check size={14} className="text-white" />}
                        </div>
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            selectedPayment === method.id ? 'bg-primary/10' : 'bg-gray-100'
                          }`}
                        >
                          <Icon
                            size={24}
                            className={selectedPayment === method.id ? 'text-primary' : 'text-gray-600'}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-secondary">{method.name}</span>
                            {method.badge && (
                              <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded font-medium">
                                {method.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{method.description}</p>
                        </div>
                        <ChevronRight
                          className={selectedPayment === method.id ? 'text-primary' : 'text-gray-400'}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-secondary mb-4">Order Summary</h2>

              {/* Cart Items */}
              <div className="space-y-3 mb-4 pb-4 border-b max-h-60 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex space-x-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-secondary line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                      <p className="text-sm font-bold text-primary">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-4 pb-4 border-b">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">
                    {shippingCharges === 0 ? 'FREE' : `₹${shippingCharges}`}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold text-secondary">Total</span>
                <span className="text-2xl font-bold text-primary">₹{total.toFixed(2)}</span>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing || !selectedAddress || !selectedPayment}
                className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed mb-4"
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </button>

              {/* Trust Indicators */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <ShieldCheck size={16} className="text-green-600" />
                  <span>100% Secure Payments</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Truck size={16} className="text-green-600" />
                  <span>Free delivery on orders above ₹499</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Package size={16} className="text-green-600" />
                  <span>Easy returns within 7 days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
