import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CartPage() {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    couponInput,
    couponMessage,
    discountPercent,
    handleCouponChange,
    handleCouponSubmit,
    subtotal,
    discountAmount,
    total,
  } = useCart();

  function handleNext() {
    navigate("/receipt");
  }

  return (
    <div style={styles.container}>
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      <ul style={styles.list}>
        {cart.map((item, index) => (
          <li key={index} style={styles.listItem}>
            <span>
              <strong>{item.id}</strong> - {item.name} - Rs. {item.price}
            </span>
            <button
              style={styles.removeButton}
              onClick={() => removeFromCart(index)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <hr />

      {/* Controlled coupon form */}
      <h3>Apply Coupon</h3>
      <form onSubmit={handleCouponSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Enter coupon code (SAVE10, FASHION20)"
          value={couponInput}
          onChange={handleCouponChange}
          style={styles.input}
        />
        <button type="submit" style={styles.applyButton}>
          Apply
        </button>
      </form>
      {couponMessage && <p>{couponMessage}</p>}

      <hr />

      <div style={styles.summary}>
        <p>Subtotal: Rs. {subtotal.toFixed(2)}</p>
        <p>Discount: {discountPercent}% (- Rs. {discountAmount.toFixed(2)})</p>
        <p style={styles.total}>Total: Rs. {total.toFixed(2)}</p>
      </div>

      <button
        style={styles.nextButton}
        onClick={handleNext}
        disabled={cart.length === 0}
      >
        Next
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "500px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 0",
    borderBottom: "1px solid #eee",
  },
  removeButton: {
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "4px 8px",
    cursor: "pointer",
  },
  form: {
    display: "flex",
    gap: "8px",
    marginTop: "10px",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  applyButton: {
    padding: "8px 14px",
    cursor: "pointer",
  },
  summary: {
    marginTop: "10px",
  },
  total: {
    fontWeight: "bold",
    fontSize: "18px",
  },
  nextButton: {
    marginTop: "10px",
    padding: "10px 20px",
    backgroundColor: "#222",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default CartPage;
