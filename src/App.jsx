import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { CartProvider } from './context/CartContext';
import ProductListing from './pages/ProductListing/ProductListing';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import Cart from './pages/Cart/Cart';
import './App.css';

function App() {
  return (
<CartProvider>
    <Router>
      <div className="app-container">
        {/* Navbar stays globally visible across all routes */}
        <Navbar />

        <main className="main-content">
          <Routes>
            {/* Main Product Grid view */}
            <Route path="/" element={<ProductListing />} />

            {/* Dynamic Product Detail view using product ID */}
            <Route path="/product/:id" element={<ProductDetails />} />

            {/* Shopping Cart view */}
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>
      </div>
    </Router>
    </CartProvider>
  );
}

export default App;