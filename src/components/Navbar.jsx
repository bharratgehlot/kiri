/** Navigation Bar, uses CartContext for tracking live item in cart */

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="global-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          KIRI
        </Link>
        <Link to="/cart" className="navbar-cart-link">
          Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}