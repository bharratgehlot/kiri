/** Product details page using pararm from url and dynamically
 * display correct product using id
 */

import React, {useState} from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import './ProductDetails.css';

export default function ProductDetails() {

  // 1. Grab the dynamic :id parameter from the URL
  const { id } = useParams();
  const { addToCart } = useCart(); 

  // Local state to track button feedback text inside this component only
  const [isAdded, setIsAdded] = useState(false);

  //2. Find the specific product matching this id (Convert string to number)
  const product = products.find(p => p.id === parseInt(id));

  //3. Handle basic errors

  if (!product) {
    return (
      <div className="details-error-container">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been removed.</p>
        <Link to="/" className="back-home-btn">Back to Kiri Store</Link>
      </div>
    );
  }

  // Handle the localized button click feedback interaction
  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);

    // Reset the button text back to normal after 2 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (

    <div className="details-page-layout">
      {/* Navigation breadcrumb to easily head back */}
      <Link to="/" className="back-link">← Back to Listing</Link>

      <div className="details-container">
        {/* Field 1: Image Wrapper */}
        <div className="details-image-wrapper">
          <img src={product.image} alt={product.name} className="details-image" />
        </div>

        {/* Info Block (Fields 2, 3, 4, 5) */}
        <div className="details-info">
          {/* Field 5: Category */}
          <span className="details-category">{product.category}</span>

          {/* Field 2: Name */}
          <h1 className="details-title">{product.name}</h1>

          {/* Field 3: Price */}
          <div className="details-price">${product.price.toFixed(2)}</div>

          <hr className="details-divider" />

          {/* Field 4: Short Description */}
          <div className="details-description-group">
            <h3>Product Overview</h3>
            <p className="details-description">{product.description}</p>
          </div>

          {/* Action button connected to our Context API */}
    
          <button
            className={`add-to-cart-btn ${isAdded ? 'success-state' : ''}`}
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}