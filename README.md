# ESSEN — Online Food Ordering System (React.js + Vite)

A modular React.js application for browsing a food menu, filtering and searching dishes, managing a shopping cart with automatic price calculation, validating customer checkout details, and tracking/managing order history with LocalStorage persistence.

## Features

### Core Requirements
- **Food Menu (`FoodMenu`, `FoodCard`)**: Displays dish image, ID, category, name, description, price, and availability badge (`Available` / `Unavailable`). Disables ordering for unavailable items.
- **Search & Category Filter (`SearchBar`, `CategoryFilter`)**: Instant search by dish name or description and category filtering (`All`, `Rice`, `Noodle`, `Fast Food`, `Drink`).
- **Shopping Cart (`ShoppingCart`, `CartItem`)**: Add items, increment/decrement quantity, remove items, clear cart, and view automatic calculations for **Total Quantity**, **Subtotal**, **Delivery Fee ($1.00)**, and **Grand Total**.
- **Checkout Form & Validation (`CheckoutForm`)**: Controlled form inputs for Customer Name, Phone Number (8–15 digits validation), Delivery Address, Payment Method (`Cash on Delivery` / `Bank Transfer`), and optional Order Note. Shows inline field errors and confirmation with an Order Number upon submission.
- **Order Management (`OrderList`, `OrderDetails`)**: Full order history, itemized receipt view, status badges (`Pending`, `Preparing`, `Completed`, `Cancelled`), and an **Admin Demo** view to update order statuses and toggle item stock availability.
- **LocalStorage Persistence**: Automatically saves and restores cart items, order history, favorites, ratings, food catalog availability, and light/dark theme across browser refreshes.

### Bonus Features Implemented
- **Interactive Food Ratings (1–5 Stars)**
- **Favorite Dishes** toggle and favorites filter
- **Discount Coupons**: `SAVE10` (10% off), `FOOD2` ($2.00 off), `FREEDEL` (free delivery)
- **Light / Dark Mode** toggle
- **Visual Order Tracking UI** (`Pending → Preparing → Completed`)
- **Admin Demo Dashboard** with order metrics and menu stock toggle
- **Export Order History as CSV**

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── FoodMenu.jsx
│   ├── FoodCard.jsx
│   ├── CategoryFilter.jsx
│   ├── SearchBar.jsx
│   ├── ShoppingCart.jsx
│   ├── CartItem.jsx
│   ├── CheckoutForm.jsx
│   ├── OrderList.jsx
│   └── OrderDetails.jsx
├── data/
│   └── foods.js
├── styles/
│   ├── global.css
│   ├── menu.css
│   └── cart.css
├── App.jsx
└── main.jsx
```

## Installation & Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Lint & Build for production**:
   ```bash
   npm run lint
   npm run build
   ```
