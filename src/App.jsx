import { useState, useEffect } from "react";
import initialFoods, {
  CATEGORIES,
  COUPONS,
  DELIVERY_FEE,
} from "./data/foods";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import FoodMenu from "./components/FoodMenu";
import ShoppingCart from "./components/ShoppingCart";
import CheckoutForm from "./components/CheckoutForm";
import OrderList from "./components/OrderList";
import OrderDetails from "./components/OrderDetails";

const INITIAL_CUSTOMER_INFO = {
  name: "",
  phone: "",
  address: "",
  paymentMethod: "Cash on Delivery",
  note: "",
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function validateCustomerForm(info) {
  const errors = {};
  const trimmedName = info.name.trim();
  const trimmedPhone = info.phone.trim();
  const trimmedAddress = info.address.trim();

  if (!trimmedName) {
    errors.name = "Customer name is required.";
  } else if (trimmedName.length < 2) {
    errors.name = "Customer name must be at least 2 characters.";
  }

  const normalizedPhone = trimmedPhone.replace(/[\s()-]/g, "");
  if (!trimmedPhone) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?\d{8,15}$/.test(normalizedPhone)) {
    errors.phone =
      "Enter a valid phone number (8–15 digits, e.g. 012 345 678).";
  }

  if (!trimmedAddress) {
    errors.address = "Delivery address is required.";
  } else if (trimmedAddress.length < 5) {
    errors.address = "Please enter a complete delivery address.";
  }

  if (
    info.paymentMethod !== "Cash on Delivery" &&
    info.paymentMethod !== "Bank Transfer"
  ) {
    errors.paymentMethod = "Please select a valid payment method.";
  }

  return errors;
}

function App() {
  // Core states required by specification
  const [foods, setFoods] = useState(() =>
    readStorage("foodsCatalog", initialFoods)
  );
  const [cartItems, setCartItems] = useState(() =>
    readStorage("cartItems", [])
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [customerInfo, setCustomerInfo] = useState(INITIAL_CUSTOMER_INFO);
  const [formErrors, setFormErrors] = useState({});
  const [orders, setOrders] = useState(() => readStorage("orders", []));
  const [selectedOrder, setSelectedOrder] = useState(null);

  // UI & Bonus states
  const [activeTab, setActiveTab] = useState("menu");
  const [favorites, setFavorites] = useState(() =>
    readStorage("favoriteFoods", [])
  );
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [userRatings, setUserRatings] = useState(() =>
    readStorage("userFoodRatings", {})
  );
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [lastConfirmedOrder, setLastConfirmedOrder] = useState(null);
  const [theme, setTheme] = useState(() =>
    readStorage("appTheme", "light")
  );
  const [toastMessage, setToastMessage] = useState("");

  // Sync LocalStorage
  useEffect(() => {
    localStorage.setItem("foodsCatalog", JSON.stringify(foods));
  }, [foods]);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("favoriteFoods", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("userFoodRatings", JSON.stringify(userRatings));
  }, [userRatings]);

  useEffect(() => {
    localStorage.setItem("appTheme", JSON.stringify(theme));
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(""), 2500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Derived price calculations
  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0;

  let discountAmount = 0;
  if (appliedCoupon && cartItems.length > 0) {
    if (appliedCoupon.type === "percent") {
      discountAmount = (subtotal * appliedCoupon.value) / 100;
    } else if (appliedCoupon.type === "fixed") {
      discountAmount = Math.min(subtotal, appliedCoupon.value);
    } else if (appliedCoupon.type === "delivery") {
      discountAmount = deliveryFee;
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  // Cart handlers (immutable updates)
  const handleAddToCart = (food) => {
    if (!food.available) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...food, quantity: 1 }];
    });
    setLastConfirmedOrder(null);
    setToastMessage(`Added "${food.name}" to cart`);
  };

  const handleIncreaseQuantity = (foodId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === foodId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQuantity = (foodId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === foodId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (foodId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== foodId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponError("");
  };

  // Coupon handlers
  const handleApplyCoupon = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setCouponError("Please enter a coupon code.");
      return;
    }
    const found = COUPONS[code];
    if (!found) {
      setCouponError("Invalid coupon. Try SAVE10, FOOD2, or FREEDEL.");
      return;
    }
    setAppliedCoupon(found);
    setCouponError("");
    setToastMessage(`Coupon ${found.code} applied!`);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError("");
  };

  // Favorite & Rating handlers
  const handleToggleFavorite = (foodId) => {
    setFavorites((prev) =>
      prev.includes(foodId)
        ? prev.filter((id) => id !== foodId)
        : [...prev, foodId]
    );
  };

  const handleRateFood = (foodId, starValue) => {
    const previousUserRating = userRatings[foodId];
    setUserRatings((prev) => ({ ...prev, [foodId]: starValue }));

    setFoods((prevFoods) =>
      prevFoods.map((food) => {
        if (food.id !== foodId) return food;
        const baseCount = food.ratingCount || 1;
        const baseTotal = food.rating * baseCount;
        if (previousUserRating) {
          const updatedTotal = baseTotal - previousUserRating + starValue;
          return {
            ...food,
            rating: Number((updatedTotal / baseCount).toFixed(1)),
          };
        }
        const newCount = baseCount + 1;
        return {
          ...food,
          rating: Number(((baseTotal + starValue) / newCount).toFixed(1)),
          ratingCount: newCount,
        };
      })
    );
    setToastMessage(`Rated ${starValue} star${starValue > 1 ? "s" : ""}!`);
  };

  // Admin: toggle availability
  const handleToggleFoodAvailability = (foodId) => {
    setFoods((prev) =>
      prev.map((food) =>
        food.id === foodId ? { ...food, available: !food.available } : food
      )
    );
  };

  // Form handlers
  const handleCustomerChange = (field, value) => {
    setCustomerInfo((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    if (cartItems.length === 0) {
      setFormErrors({
        cart: "Your cart is empty. Add food items before placing an order.",
      });
      return;
    }

    const errors = validateCustomerForm(customerInfo);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
    const newOrder = {
      id: orderNumber,
      orderNumber,
      createdAt: new Date().toISOString(),
      status: "Pending",
      customer: {
        name: customerInfo.name.trim(),
        phone: customerInfo.phone.trim(),
        address: customerInfo.address.trim(),
        paymentMethod: customerInfo.paymentMethod,
        note: customerInfo.note.trim(),
      },
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      totalQuantity,
      subtotal,
      deliveryFee,
      discountAmount,
      couponCode: appliedCoupon ? appliedCoupon.code : null,
      grandTotal,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrder(newOrder);
    setLastConfirmedOrder(newOrder);
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponError("");
    setCustomerInfo(INITIAL_CUSTOMER_INFO);
    setFormErrors({});
    setToastMessage(`Order ${orderNumber} placed successfully!`);
  };

  // Order status update (Admin Demo)
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    setSelectedOrder((prev) =>
      prev && prev.id === orderId ? { ...prev, status: newStatus } : prev
    );
    setLastConfirmedOrder((prev) =>
      prev && prev.id === orderId ? { ...prev, status: newStatus } : prev
    );
    setToastMessage(`Order ${orderId} updated to ${newStatus}`);
  };

  // Export Order History CSV
  const handleExportOrdersCSV = () => {
    if (orders.length === 0) return;

    const escapeCell = (val) => {
      const str = String(val ?? "");
      return `"${str.replace(/"/g, '""')}"`;
    };

    const headers = [
      "Order Number",
      "Date",
      "Customer Name",
      "Phone",
      "Address",
      "Payment Method",
      "Items",
      "Total Qty",
      "Subtotal",
      "Delivery Fee",
      "Discount",
      "Grand Total",
      "Status",
      "Note",
    ];

    const rows = orders.map((order) => [
      order.orderNumber,
      new Date(order.createdAt).toLocaleString(),
      order.customer.name,
      order.customer.phone,
      order.customer.address,
      order.customer.paymentMethod,
      order.items.map((i) => `${i.name} x${i.quantity}`).join("; "),
      order.totalQuantity,
      order.subtotal.toFixed(2),
      order.deliveryFee.toFixed(2),
      (order.discountAmount || 0).toFixed(2),
      order.grandTotal.toFixed(2),
      order.status,
      order.customer.note || "",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCell).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `order-history-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToastMessage("Exported order history to CSV");
  };

  // Filter foods using filter()
  const filteredFoods = foods.filter((food) => {
    const matchesSearch =
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || food.category === selectedCategory;
    const matchesFavorite =
      !showFavoritesOnly || favorites.includes(food.id);
    return matchesSearch && matchesCategory && matchesFavorite;
  });

  const activeOrderForView =
    selectedOrder && orders.find((o) => o.id === selectedOrder.id)
      ? orders.find((o) => o.id === selectedOrder.id)
      : orders[0] || null;

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        cartCount={totalQuantity}
        orderCount={orders.length}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
      />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      <main className="app-main">
        {activeTab === "menu" && (
          <div className="menu-workspace">
            <section className="menu-column" aria-label="Food Menu Section">
              <div className="hero-banner">
                <div>
                  <span className="hero-eyebrow">Freshly Prepared Daily</span>
                  <h1>Order Your Favorite Meal in Seconds</h1>
                  <p>
                    Explore rice bowls, hot noodles, fast food, and chilled
                    drinks. Filter by category, save favorites, and apply
                    promo codes at checkout.
                  </p>
                </div>
                <div className="hero-stats">
                  <div className="stat-pill">
                    <strong>{foods.filter((f) => f.available).length}</strong>
                    <span>Available Now</span>
                  </div>
                  <div className="stat-pill">
                    <strong>$1.00</strong>
                    <span>Flat Delivery</span>
                  </div>
                </div>
              </div>

              <div className="menu-controls">
                <SearchBar
                  searchTerm={searchTerm}
                  onSearch={setSearchTerm}
                />
                <CategoryFilter
                  categories={CATEGORIES}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  showFavoritesOnly={showFavoritesOnly}
                  onToggleFavoritesOnly={() =>
                    setShowFavoritesOnly((prev) => !prev)
                  }
                  favoritesCount={favorites.length}
                />
              </div>

              <FoodMenu
                foods={filteredFoods}
                onAddToCart={handleAddToCart}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                userRatings={userRatings}
                onRateFood={handleRateFood}
              />
            </section>

            <aside className="cart-column" aria-label="Cart and Checkout">
              {lastConfirmedOrder && (
                <div className="order-confirmation-card" role="status">
                  <div className="confirmation-header">
                    <span className="badge badge-completed">Order Confirmed</span>
                    <span className="order-number-tag">
                      {lastConfirmedOrder.orderNumber}
                    </span>
                  </div>
                  <h3>Thank you, {lastConfirmedOrder.customer.name}!</h3>
                  <p>
                    Your order total of{" "}
                    <strong>${lastConfirmedOrder.grandTotal.toFixed(2)}</strong>{" "}
                    has been received and is currently{" "}
                    <strong>{lastConfirmedOrder.status}</strong>.
                  </p>
                  <div className="confirmation-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setSelectedOrder(lastConfirmedOrder);
                        setActiveTab("orders");
                      }}
                    >
                      Track Order
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => setLastConfirmedOrder(null)}
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}

              <ShoppingCart
                cartItems={cartItems}
                totalQuantity={totalQuantity}
                subtotal={subtotal}
                deliveryFee={deliveryFee}
                discountAmount={discountAmount}
                grandTotal={grandTotal}
                appliedCoupon={appliedCoupon}
                couponError={couponError}
                onIncrease={handleIncreaseQuantity}
                onDecrease={handleDecreaseQuantity}
                onRemove={handleRemoveFromCart}
                onClearCart={handleClearCart}
                onApplyCoupon={handleApplyCoupon}
                onRemoveCoupon={handleRemoveCoupon}
              />

              <CheckoutForm
                customerInfo={customerInfo}
                formErrors={formErrors}
                isCartEmpty={cartItems.length === 0}
                grandTotal={grandTotal}
                onChange={handleCustomerChange}
                onSubmit={handleCheckoutSubmit}
              />
            </aside>
          </div>
        )}

        {(activeTab === "orders" || activeTab === "admin") && (
          <div className="orders-workspace">
            <OrderList
              orders={orders}
              selectedOrderId={activeOrderForView?.id || null}
              onSelectOrder={setSelectedOrder}
              isAdminMode={activeTab === "admin"}
              onUpdateStatus={handleUpdateOrderStatus}
              onExportCSV={handleExportOrdersCSV}
              foods={foods}
              onToggleFoodAvailability={handleToggleFoodAvailability}
            />
            <OrderDetails
              order={activeOrderForView}
              isAdminMode={activeTab === "admin"}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          ESSEN Online Food Ordering System — React.js + Vite +
          LocalStorage
        </p>
      </footer>
    </div>
  );
}

export default App;
