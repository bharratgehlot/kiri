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

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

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


  // Calculate dynamic page boundaries based on filtered results
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Slice the filtered array to only show the 6 items for the active page
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  // Handler for changing pages safely + auto-scrolls view up to the top of the grid
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset pagination back to page 1 whenever filters change to prevent empty index viewing
  useMemo(() => {
    setCurrentPage(1);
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
        {paginatedProducts.length === 0 ? (
          <div className="empty-state">No products found matching your criteria.</div>
        ) : (
          <>
            {/* Render only the sliced subset array */}
            <div className="product-grid">
              {paginatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* NEW: Pagination Controller Elements */}
            {totalPages > 1 && (
              <div className="pagination-container">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="pag-nav-btn"
                >
                  Prev
                </button>

                {[...Array(totalPages)].map((_, index) => {
                  const pageNum = index + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`pag-number-btn ${currentPage === pageNum ? 'active' : ''}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="pag-nav-btn"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>


    </div>);
}