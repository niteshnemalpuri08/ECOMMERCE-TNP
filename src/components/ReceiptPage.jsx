import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ReceiptPage() {
  const { cart, discountPercent, discountAmount, subtotal, total } = useCart();

  if (cart.length === 0) {
    return (
      <div style={styles.container}>
        <h2>No Order Found</h2>
        <p>Your cart is empty, so there is nothing to show on the receipt.</p>
        <Link to="/fashion/mens">Go back to shopping</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Order Receipt</h2>
      <p>Thank you for your purchase!</p>

      <ul style={styles.list}>
        {cart.map((item, index) => (
          <li key={index} style={styles.listItem}>
            <strong>{item.id}</strong> - {item.name} - Rs. {item.price}
          </li>
        ))}
      </ul>

      <hr />

      <p>Subtotal: Rs. {subtotal.toFixed(2)}</p>
      <p>
        Discount Applied: {discountPercent}% (- Rs. {discountAmount.toFixed(2)})
      </p>
      <p style={styles.total}>Final Amount Paid: Rs. {total.toFixed(2)}</p>

      <Link to="/fashion/mens" style={styles.link}>
        Continue Shopping
      </Link>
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
    padding: "6px 0",
    borderBottom: "1px solid #eee",
  },
  total: {
    fontWeight: "bold",
    fontSize: "18px",
  },
  link: {
    display: "inline-block",
    marginTop: "10px",
  },
};

export default ReceiptPage;
