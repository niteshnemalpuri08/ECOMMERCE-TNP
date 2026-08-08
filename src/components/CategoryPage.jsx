import React from "react";
import { useParams, Link, Outlet } from "react-router-dom";
import products from "../data/products";

function CategoryPage() {
  // category comes from the URL, e.g. "mens" or "womens"
  const { category } = useParams();

  // Filter the full product list down to just this category
  const categoryProducts = products.filter((p) => p.category === category);

  return (
    <div>
      <h2 style={styles.heading}>
        Category: {category} ({categoryProducts.length} items)
      </h2>

      {categoryProducts.length === 0 && (
        <p>No products found in this category.</p>
      )}

      <div style={styles.grid}>
        {categoryProducts.map((product) => (
          <Link
            key={product.id}
            to={`/fashion/${category}/${product.id}`}
            style={styles.card}
          >
            <p style={styles.productId}>ID: {product.id}</p>
            <p style={styles.productName}>{product.name}</p>
            <p style={styles.productPrice}>Rs. {product.price}</p>
          </Link>
        ))}
      </div>

      <hr style={styles.divider} />

      {/* When the URL is /fashion/:category/:productId,
          ProductDetail renders here, right below the product list. */}
      <Outlet />
    </div>
  );
}

const styles = {
  heading: {
    textTransform: "capitalize",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "14px",
  },
  card: {
    display: "block",
    width: "180px",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#222",
  },
  productId: {
    fontSize: "12px",
    color: "#888",
    margin: 0,
  },
  productName: {
    fontWeight: "bold",
    margin: "6px 0",
  },
  productPrice: {
    margin: 0,
  },
  divider: {
    margin: "20px 0",
  },
};

export default CategoryPage;
