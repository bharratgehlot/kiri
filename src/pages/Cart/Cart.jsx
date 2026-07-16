/** Cart Page - Uses CartContext */

import React from "react";
import { Link } from 'react-router-dom';
import { useCart } from "../../context/CartContext";;
import './Cart.css'

export default function Cart() {

  // Extracting value from custom hook
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  // Handle empty state gracefully
  if(cart.length === 0){
    return(
      <div className="cart-empty-container">
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added any premium pieces to your collection yet.</p>
        <Link to="/" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }


  return (
    <div className="cart-page-layout">
      <h1>Shopping Cart</h1>

      <div className="cart-content-grid">
        {/* Left Side: Cart Item List */}
        <div className="cart-items-list">
          {cart.map((item) => (
            <div key={item.id} className="cart-item-card">
              <div className="cart-item-image-wrapper">
                <img src={item.image} alt={item.name} className="cart-item-image" />
              </div>

              <div className="cart-item-details">
                <div className="cart-item-header">
                  <h3>{item.name}</h3>
                  <span className="cart-item-category">{item.category}</span>
                </div>

                <div className="cart-item-actions">
                  {/* Quantity adjustment controls */}
                  <div className="quantity-controller">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <span className="qty-display">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>

                  {/* Delete individual item row */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="remove-item-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Dynamic row total pricing */}
              <div className="cart-item-price-block">
                <span className="cart-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Sticky Checkout Summary Order Window */}
        <aside className="cart-summary-sidebar">
          <div className="summary-card">
            <h3>Order Summary</h3>
            <hr className="summary-divider" />
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-shipping-tag">Free</span>
            </div>
            <hr className="summary-divider" />
            <div className="summary-row total-row">
              <span>Grand Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={() => alert('Checkout demo complete!')}>
              Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}