// A simple hardcoded list of products.
// Mens products use IDs starting with "M", Womens products use IDs starting with "W".
// The "category" field matches the :category URL param used in routing (e.g. "mens", "womens").

const products = [
  {
    id: "M101",
    category: "mens",
    name: "Classic Cotton T-Shirt",
    price: 499,
    description: "A comfortable everyday cotton t-shirt for men.",
  },
  {
    id: "M102",
    category: "mens",
    name: "Slim Fit Jeans",
    price: 1299,
    description: "Stylish slim fit denim jeans, machine washable.",
  },
  {
    id: "M103",
    category: "mens",
    name: "Casual Sneakers",
    price: 1999,
    description: "Lightweight sneakers perfect for daily wear.",
  },
  {
    id: "M104",
    category: "mens",
    name: "Formal Shirt",
    price: 899,
    description: "Crisp formal shirt suitable for office wear.",
  },
  {
    id: "W201",
    category: "womens",
    name: "Floral Summer Dress",
    price: 1499,
    description: "Light and breezy floral dress for summer days.",
  },
  {
    id: "W202",
    category: "womens",
    name: "High Waist Leggings",
    price: 699,
    description: "Stretchy high waist leggings for everyday comfort.",
  },
  {
    id: "W203",
    category: "womens",
    name: "Denim Jacket",
    price: 1799,
    description: "A trendy denim jacket that goes with everything.",
  },
  {
    id: "W204",
    category: "womens",
    name: "Running Shoes",
    price: 1999,
    description: "Comfortable running shoes with good grip.",
  },
];

export default products;
