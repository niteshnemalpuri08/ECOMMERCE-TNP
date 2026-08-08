import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  // productId comes from the URL, e.g. "M101"
  const { productId } = useParams();
  const { addToCart } = useCart();

  // Find the matching product from our data file
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div style={styles.box}>
      <h3>Product Details</h3>
      <p>
        <strong>Product ID:</strong> {product.id}
      </p>
      <p>
        <strong>Name:</strong> {product.name}
      </p>
      <p>
        <strong>Description:</strong> {product.description}
      </p>
      <p>
        <strong>Price:</strong> Rs. {product.price}
      </p>

      <button style={styles.button} onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  box: {
    marginTop: "10px",
    padding: "16px",
    border: "1px solid #999",
    borderRadius: "8px",
    maxWidth: "320px",
    backgroundColor: "#fafafa",
  },
  button: {
    marginTop: "10px",
    padding: "8px 14px",
    backgroundColor: "#222",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default ProductDetail;
