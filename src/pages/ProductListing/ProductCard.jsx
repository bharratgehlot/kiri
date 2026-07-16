/** The product card page - this card contains five essential fields and a button
 * linking to the dynamic Product Details page.
 */

import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function ProductCard({ product }) {

  const { wishlist, toggleWishlist } = useCart(); // Wishlist

  // Check if this specific item is currently in the wishlist
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className = "product-card" >
    <div className="product-image-wrapper">
      <img src={product.image} alt={product.name} className="product-image" />
      <span className="product-category-tag">{product.category}</span>

        <button
          onClick={() => toggleWishlist(product)}
          className={`wishlist-toggle-btn ${isWishlisted ? 'active' : ''}`}
          aria-label="Toggle Wishlist"
        >
          {isWishlisted ? "❤️" : "🖤"}
        </button>

    </div>
    <div className="product-info">
      <h3 className="product-title">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <div className="product-footer">
        <span className="product-price">${product.price.toFixed(2)}</span>
        <Link to={`/product/${product.id}`} className="view-details-btn">
          View Details
        </Link>
      </div>
    </div>
  </div >
  );
}