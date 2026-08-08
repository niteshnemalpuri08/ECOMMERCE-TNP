import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import FashionLayout from "./components/FashionLayout";
import CategoryPage from "./components/CategoryPage";
import ProductDetail from "./components/ProductDetail";
import CartPage from "./components/CartPage";
import ReceiptPage from "./components/ReceiptPage";

function App() {
  return (
    // CartProvider wraps everything so all pages can access cart state
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Homepage redirects straight to /fashion/mens */}
          <Route path="/" element={<Navigate to="/fashion/mens" replace />} />

          {/* Nested routing under /fashion */}
          <Route path="/fashion" element={<FashionLayout />}>
            <Route path=":category" element={<CategoryPage />}>
              <Route path=":productId" element={<ProductDetail />} />
            </Route>
          </Route>

          {/* Top-level routes */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/receipt" element={<ReceiptPage />} />

          {/* Fallback for any unknown route */}
          <Route
            path="*"
            element={<Navigate to="/fashion/mens" replace />}
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
