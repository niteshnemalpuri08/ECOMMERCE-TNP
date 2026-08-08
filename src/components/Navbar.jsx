import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cart } = useCart();

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.brand}>
          MyFashionShop
        </Link>
        <Link to="/fashion/mens" style={styles.link}>
          Mens
        </Link>
        <Link to="/fashion/womens" style={styles.link}>
          Womens
        </Link>
      </div>

      <div style={styles.right}>
        <Link to="/cart" style={styles.link}>
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#222",
    color: "#fff",
  },
  left: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },
  right: {
    display: "flex",
    alignItems: "center",
  },
  brand: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: "18px",
    textDecoration: "none",
    marginRight: "10px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "15px",
  },
};

export default Navbar;
