import React from "react";
import { Link, Outlet } from "react-router-dom";

// This layout wraps every route under /fashion.
// It shows category links, and <Outlet /> renders whichever
// nested route currently matches (CategoryPage, and inside that, ProductDetail).
function FashionLayout() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Fashion Store</h1>

      <div style={styles.categoryLinks}>
        <Link to="/fashion/mens" style={styles.categoryLink}>
          Mens
        </Link>
        <Link to="/fashion/womens" style={styles.categoryLink}>
          Womens
        </Link>
      </div>

      <hr />

      {/* Nested route content (CategoryPage) renders here */}
      <Outlet />
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },
  title: {
    marginBottom: "10px",
  },
  categoryLinks: {
    display: "flex",
    gap: "16px",
    marginBottom: "10px",
  },
  categoryLink: {
    padding: "8px 14px",
    backgroundColor: "#eee",
    borderRadius: "6px",
    textDecoration: "none",
    color: "#222",
    fontWeight: "bold",
  },
};

export default FashionLayout;
