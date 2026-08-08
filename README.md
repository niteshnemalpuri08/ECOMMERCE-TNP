# My Fashion Shop (React Router v6 + Context API)

A simple, beginner-friendly e-commerce demo app.

## How to run

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## What it does

- `/` redirects to `/fashion/mens`
- `/fashion/:category` (e.g. `/fashion/mens`, `/fashion/womens`) shows a list of products
- `/fashion/:category/:productId` shows product details below the list (nested route) and lets you add it to the cart
- `/cart` shows your cart items, a coupon form (try `SAVE10` or `FASHION20`), subtotal, discount, and total
- `/receipt` shows a final summary after you click "Next" on the cart page

## File structure

```
src/
  data/products.js         - hardcoded product list (IDs like M101, W201)
  context/CartContext.jsx  - cart, coupon, discount, subtotal, total state
  components/
    Navbar.jsx
    FashionLayout.jsx
    CategoryPage.jsx
    ProductDetail.jsx
    CartPage.jsx
    ReceiptPage.jsx
  App.jsx                  - routing setup
  main.jsx                 - React entry point
```
