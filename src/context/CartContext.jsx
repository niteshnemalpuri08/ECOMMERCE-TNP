import React, { createContext, useContext, useState } from "react";

// 1. Create the context object.
const CartContext = createContext(null);

// A simple lookup table for coupon codes -> discount percentage.
const COUPONS = {
  SAVE10: 10,
  FASHION20: 20,
};

// 2. Create the Provider component. This holds ALL of our shared state.
export function CartProvider({ children }) {
  // cart is just an array of product objects that were added.
  const [cart, setCart] = useState([]);

  // controlled input value for the coupon text field
  const [couponInput, setCouponInput] = useState("");

  // the message we show after a coupon is submitted (success or error)
  const [couponMessage, setCouponMessage] = useState("");

  // the actual discount percentage currently applied (0 if none)
  const [discountPercent, setDiscountPercent] = useState(0);

  // Add a product to the cart
  function addToCart(product) {
    setCart((prevCart) => [...prevCart, product]);
  }

  // Remove one item from the cart by its index in the array
  function removeFromCart(index) {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  }

  // Called every time the coupon input changes (controlled component)
  function handleCouponChange(event) {
    setCouponInput(event.target.value);
  }

  // Called when the coupon form is submitted
  function handleCouponSubmit(event) {
    event.preventDefault();

    const code = couponInput.trim().toUpperCase();

    if (COUPONS[code]) {
      setDiscountPercent(COUPONS[code]);
      setCouponMessage(`Coupon "${code}" applied! You saved ${COUPONS[code]}%.`);
    } else {
      setDiscountPercent(0);
      setCouponMessage(`Coupon "${code}" is not valid.`);
    }
  }

  // Subtotal = sum of all item prices, before discount
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Discount amount in rupees, based on the subtotal
  const discountAmount = (subtotal * discountPercent) / 100;

  // Final total after discount is subtracted
  const total = subtotal - discountAmount;

  // Everything below is available to any component that calls useCart()
  const value = {
    cart,
    addToCart,
    removeFromCart,
    couponInput,
    couponMessage,
    discountPercent,
    handleCouponChange,
    handleCouponSubmit,
    subtotal,
    discountAmount,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// 3. A small custom hook so components can just call useCart()
// instead of importing useContext + CartContext every time.
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a <CartProvider>");
  }
  return context;
}
