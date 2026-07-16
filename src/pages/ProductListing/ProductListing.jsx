/** Main product listing page */

import React from "react";
import { useState, useMemo } from "react";
import { products } from '../../data/products';
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import './ProductListing.css';



export default function ProductListing() {


// States

const [searchTerm, setSearchTerm] = useState('');
const [selectedCategory, setSelectedCategory] = useState('All');
const [sortBy, setSortBy] = useState('');

  // Extract unique categories dynamically from the products mock data
  const categories = useMemo(() => {
    return [...new Set(products.map(p => p.category))];
  }, []);

  // Filter and sort computation
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search filter
    if (searchTerm.trim() !== '') {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 3. Sorting logic
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-a-z') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-z-a') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy]);


  return (
    <div className="listing-page-layout">
      <FilterSidebar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={categories}
      />

      <div className="grid-container-wrapper">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">No products found matching your criteria.</div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>);
}