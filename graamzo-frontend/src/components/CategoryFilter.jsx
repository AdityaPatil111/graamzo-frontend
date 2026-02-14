import React, { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

const CategoryFilter = ({ selectedCategory, onCategoryChange, onFilterChange }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const categories = [
    { id: 'all', name: 'All Products', icon: '🛒' },
    { id: 'spices', name: 'Spices', icon: '🌶️' },
    { id: 'pickles', name: 'Pickles', icon: '🥒' },
    { id: 'snacks', name: 'Snacks', icon: '🍪' },
    { id: 'grains', name: 'Grains', icon: '🌾' },
    { id: 'oils', name: 'Oils', icon: '🫒' },
    { id: 'sweets', name: 'Sweets', icon: '🍬' },
    { id: 'handicrafts', name: 'Handicrafts', icon: '🎨' },
  ];

  const handleApplyFilters = () => {
    onFilterChange({ priceRange, sortBy });
    setShowFilters(false);
  };

  return (
    <div className="bg-white py-6">
      <div className="container mx-auto px-4">
        {/* Categories */}
        <div className="flex items-center space-x-4 mb-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`category-btn flex items-center space-x-2 whitespace-nowrap flex-shrink-0 ${
                selectedCategory === category.id ? 'category-btn-active' : ''
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Filter Button and Applied Filters */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 text-secondary hover:text-primary transition-colors"
          >
            <SlidersHorizontal size={20} />
            <span className="font-medium">More Filters</span>
          </button>

          <div className="text-sm text-gray-600">
            Showing products for: <span className="font-semibold text-primary">{categories.find(c => c.id === selectedCategory)?.name}</span>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-4 p-4 bg-accent/30 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-secondary">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <X size={20} className="text-secondary hover:text-primary" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Price Range Filter */}
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  Price Range
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="all">All Prices</option>
                  <option value="0-200">₹0 - ₹200</option>
                  <option value="200-500">₹200 - ₹500</option>
                  <option value="500-1000">₹500 - ₹1000</option>
                  <option value="1000+">₹1000+</option>
                </select>
              </div>

              {/* Sort By Filter */}
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* Apply Button */}
              <div className="flex items-end">
                <button
                  onClick={handleApplyFilters}
                  className="btn-primary w-full"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryFilter;
