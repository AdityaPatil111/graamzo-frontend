import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, Heart, Star, ChevronLeft, ChevronRight, 
  Truck, Shield, Package, ArrowLeft, Share2, Check, X,
  Clock, Leaf, Award, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockProducts } from '../data/mockData';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    // Find product by ID
    const foundProduct = mockProducts.find(p => p.id === parseInt(id));
    if (foundProduct) {
      // Add additional details for product page
      const detailedProduct = {
        ...foundProduct,
        images: [
          foundProduct.image,
          'https://images.unsplash.com/photo-1596040033229-a0b3b38d7b72?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1615485500134-275ac08a6df7?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=800&h=800&fit=crop',
        ],
        description: `Experience the authentic taste of rural India with our ${foundProduct.name}. Handcrafted by skilled women artisans from Bachat Gat groups, this product represents generations of traditional knowledge and sustainable practices.

Our ${foundProduct.name} is made using time-honored techniques passed down through generations. Each batch is carefully prepared with love and attention to detail, ensuring you receive only the finest quality.

Perfect for daily use, this product adds authentic flavor and nutrition to your meals while supporting rural women entrepreneurs and their families.`,
        longDescription: `
**Why Choose Our ${foundProduct.name}?**

Our ${foundProduct.name} stands out for its exceptional quality and authentic taste. Sourced directly from rural artisans, every product tells a story of tradition, sustainability, and empowerment.

**Key Highlights:**
- 100% Natural and Chemical-Free
- Traditionally Made by Rural Women Artisans
- No Artificial Preservatives or Colors
- Supports Sustainable Farming Practices
- Direct from Farm to Your Table

**How It's Made:**
Each batch of ${foundProduct.name} is prepared using traditional methods that have been perfected over generations. Our artisan partners use only the finest ingredients, sourced from local organic farms. The preparation process involves careful selection, cleaning, and processing to maintain the natural goodness and authentic flavor.

**Storage Instructions:**
Store in a cool, dry place away from direct sunlight. Once opened, transfer to an airtight container to maintain freshness.

**Social Impact:**
By purchasing this product, you're directly supporting rural women artisans and their communities. Your purchase helps provide sustainable livelihoods, education for children, and economic independence for these talented craftswomen.
        `,
        ingredients: ['100% Natural Ingredients', 'No Preservatives', 'No Artificial Colors', 'Traditional Spices'],
        weight: '250g',
        shelfLife: '6 months',
        manufactured: 'Rural India',
        inStock: true,
        deliveryTime: '3-5 business days',
        reviews: [
          {
            id: 1,
            name: 'Priya Sharma',
            rating: 5,
            date: '2024-01-15',
            comment: 'Absolutely authentic! The taste reminds me of my grandmother\'s cooking. Amazing quality and freshness.',
            verified: true
          },
          {
            id: 2,
            name: 'Rajesh Kumar',
            rating: 5,
            date: '2024-01-10',
            comment: 'Best quality I\'ve found online. You can really taste the difference. Will definitely order again!',
            verified: true
          },
          {
            id: 3,
            name: 'Meera Patel',
            rating: 4,
            date: '2024-01-05',
            comment: 'Great product! Packaging was excellent and delivery was prompt. Slightly pricey but worth it for the quality.',
            verified: true
          }
        ]
      };
      setProduct(detailedProduct);
    }
  }, [id]);

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Product Not Found</h2>
          <button onClick={() => navigate('/')} className="btn-primary mt-4">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Success Message */}
      <AnimatePresence>
        {showSuccessMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 right-4 z-50 bg-primary text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2"
          >
            <Check size={20} />
            <span className="font-medium">Added to cart successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <button onClick={() => navigate('/')} className="text-gray-500 hover:text-primary transition-colors">
              Home
            </button>
            <span className="text-gray-400">/</span>
            <button onClick={() => navigate('/')} className="text-gray-500 hover:text-primary transition-colors">
              {product.category}
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-secondary font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-secondary hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Products</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg mb-4 relative group">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              
              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white p-3 rounded-full shadow-md transition-all"
              >
                <Heart
                  size={24}
                  className={`${isWishlisted ? 'fill-red-500 text-red-500' : 'text-secondary'}`}
                />
              </button>

              {/* Share Button */}
              <button className="absolute top-4 left-4 bg-white/90 hover:bg-white p-3 rounded-full shadow-md transition-all">
                <Share2 size={24} className="text-secondary" />
              </button>

              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft size={24} className="text-secondary" />
                  </button>
                  <button
                    onClick={() => setSelectedImage((prev) => (prev + 1) % product.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight size={24} className="text-secondary" />
                  </button>
                </>
              )}

              {/* Badge */}
              {product.badge && (
                <div className="absolute bottom-4 left-4 bg-primary text-white px-4 py-2 rounded-lg font-bold">
                  {product.badge}
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-primary shadow-md' : 'border-gray-200 hover:border-primary/50'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-24 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {/* Category & Stock */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-primary font-semibold uppercase tracking-wide">{product.category}</span>
              {product.inStock ? (
                <span className="flex items-center space-x-1 text-green-600 text-sm font-medium">
                  <Check size={16} />
                  <span>In Stock</span>
                </span>
              ) : (
                <span className="flex items-center space-x-1 text-red-600 text-sm font-medium">
                  <X size={16} />
                  <span>Out of Stock</span>
                </span>
              )}
            </div>

            {/* Product Name */}
            <h1 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={`${
                      i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold text-secondary">{product.rating}</span>
              <span className="text-gray-500">({product.reviews.length} reviews)</span>
            </div>

            {/* Price */}
            <div className="bg-accent/30 rounded-xl p-6 mb-6">
              <div className="flex items-baseline space-x-3 mb-2">
                <span className="text-4xl font-bold text-primary">₹{product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">₹{product.originalPrice}</span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-gray-600">Inclusive of all taxes</p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-700">
                <Package size={20} className="text-primary" />
                <span className="text-sm">Weight: {product.weight}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <Clock size={20} className="text-primary" />
                <span className="text-sm">Shelf Life: {product.shelfLife}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <Leaf size={20} className="text-primary" />
                <span className="text-sm">100% Natural</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <Users size={20} className="text-primary" />
                <span className="text-sm">Artisan Made</span>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-gray-700 leading-relaxed mb-6">
              {product.description.split('\n\n')[0]}
            </p>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-secondary mb-3">Quantity</label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border-2 border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <span className="text-xl font-bold">-</span>
                  </button>
                  <span className="px-6 py-2 font-semibold text-lg border-x-2 border-gray-300">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    disabled={quantity >= 10}
                  >
                    <span className="text-xl font-bold">+</span>
                  </button>
                </div>
                <span className="text-sm text-gray-500">(Max 10 per order)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 btn-primary flex items-center justify-center space-x-2 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={22} />
                <span>Add to Cart</span>
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="flex-1 btn-secondary flex items-center justify-center space-x-2 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Buy Now</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Truck className="text-primary" size={24} />
                </div>
                <p className="text-xs font-medium text-gray-700">Free Delivery</p>
                <p className="text-xs text-gray-500">Above ₹499</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="text-primary" size={24} />
                </div>
                <p className="text-xs font-medium text-gray-700">100% Authentic</p>
                <p className="text-xs text-gray-500">Guaranteed</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="text-primary" size={24} />
                </div>
                <p className="text-xs font-medium text-gray-700">Artisan Made</p>
                <p className="text-xs text-gray-500">With Love</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 bg-white rounded-xl shadow-md overflow-hidden">
          {/* Tab Headers */}
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('description')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'description'
                  ? 'text-primary border-b-2 border-primary bg-primary/5'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('ingredients')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'ingredients'
                  ? 'text-primary border-b-2 border-primary bg-primary/5'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Ingredients & Info
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'reviews'
                  ? 'text-primary border-b-2 border-primary bg-primary/5'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Reviews ({product.reviews.length})
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'description' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose max-w-none"
              >
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.longDescription}
                </div>
              </motion.div>
            )}

            {activeTab === 'ingredients' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-xl font-bold text-secondary mb-4">Ingredients</h3>
                <ul className="space-y-2 mb-6">
                  {product.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Check size={18} className="text-primary" />
                      <span className="text-gray-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-xl font-bold text-secondary mb-4 mt-8">Product Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm text-gray-600">Weight</p>
                    <p className="font-semibold text-secondary">{product.weight}</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm text-gray-600">Shelf Life</p>
                    <p className="font-semibold text-secondary">{product.shelfLife}</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm text-gray-600">Manufactured In</p>
                    <p className="font-semibold text-secondary">{product.manufactured}</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm text-gray-600">Delivery Time</p>
                    <p className="font-semibold text-secondary">{product.deliveryTime}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-secondary mb-2">Customer Reviews</h3>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Star size={24} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-3xl font-bold text-secondary">{product.rating}</span>
                    </div>
                    <div className="text-gray-600">
                      <p className="font-medium">Based on {product.reviews.length} reviews</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {product.reviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="font-semibold text-secondary">{review.name}</p>
                            {review.verified && (
                              <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full flex items-center space-x-1">
                                <Check size={12} />
                                <span>Verified Purchase</span>
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={16}
                                  className={`${
                                    i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>

                <button className="mt-8 btn-primary w-full sm:w-auto">
                  Write a Review
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Related Products - You can add this later */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-secondary mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Add related products here */}
            <div className="text-center text-gray-500 col-span-full py-8">
              Related products will appear here
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
