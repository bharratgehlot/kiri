/** This file handle global context for Cart system, using ContextAPI
 * We will use ContextAPI as project is small and we dont want heavy libraries like Zustland or redux.
 * 
*/

import React, { createContext, useState, useContext, useEffect } from "react";

// Initialize the Context
const CartContext = createContext();

// main function 

export function CartProvider({ children }) {
  // Check local storage data if exist, otherwise start empty
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem('kiri_cart');
    return localData ? JSON.parse(localData) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const localWishlist = localStorage.getItem('kiri_wishlist');
    return localWishlist ? JSON.parse(localWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem('kiri_cart', JSON.stringify(cart));
  }, [cart]);

  // Sync Wishlist to Local Storage
  useEffect(() => {
    localStorage.setItem('kiri_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Action 1: Add item to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      // Check if item already exists in the cart
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        // If it exists, increase its quantity by 1
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // If it's a new item, add it to the array with an initial quantity of 1
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Action 2: Remove a product completely from the cart
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Action 3: Update item quantities (+ or - buttons)
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return; // Guard rail: Prevent quantity from hitting 0 or negative numbers

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Toggle item in wishlist (Adds if missing, removes if present)
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isAlreadyWishlisted = prevWishlist.some((item) => item.id === product.id);
      if (isAlreadyWishlisted) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  // Action 4: Compute Grand Total and Total Items dynamically
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      cartTotal,
      cartCount,
      wishlist,
      toggleWishlist
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for cleaner imports in page components

export function useCart() {
  return useContext(CartContext);
}