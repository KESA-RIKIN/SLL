import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import AddToCartAnimation from './components/AddToCartAnimation';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

function AppContent() {
  const { isAnimating, lastAddedProduct } = useCart();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductListingPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
      {lastAddedProduct && (
        <AddToCartAnimation
          isAnimating={isAnimating}
          productImage={lastAddedProduct.image}
          productName={lastAddedProduct.name}
        />
      )}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen">
            <AppContent />
          </div>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;

