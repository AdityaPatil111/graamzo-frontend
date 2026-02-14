import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import AnnouncementBar from '../components/AnnouncementBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';
import { mockProducts, filterProductsByCategory, filterProductsByPrice, sortProducts } from '../data/mockData';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [displayProducts, setDisplayProducts] = useState(mockProducts);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    sortBy: 'popular',
  });

  // Handle category change
  const handleCategoryChange = (category) => {
    setLoading(true);
    setSelectedCategory(category);
    
    // Simulate API call delay
    setTimeout(() => {
      let filtered = filterProductsByCategory(category);
      filtered = filterProductsByPrice(filtered, filters.priceRange);
      filtered = sortProducts(filtered, filters.sortBy);
      setDisplayProducts(filtered);
      setLoading(false);
    }, 300);
  };

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setLoading(true);
    setFilters(newFilters);
    
    setTimeout(() => {
      let filtered = filterProductsByCategory(selectedCategory);
      filtered = filterProductsByPrice(filtered, newFilters.priceRange);
      filtered = sortProducts(filtered, newFilters.sortBy);
      setDisplayProducts(filtered);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <AnnouncementBar />
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        onFilterChange={handleFilterChange}
      />
      
      <main className="flex-grow bg-gray-50">
        <ProductGrid
          products={displayProducts}
          loading={loading}
          category={selectedCategory}
        />
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
