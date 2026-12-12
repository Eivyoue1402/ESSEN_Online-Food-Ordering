function Navbar({
  activeTab,
  onSelectTab,
  cartCount,
  orderCount,
  theme,
  onToggleTheme,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand-logo"
          onClick={() => onSelectTab("menu")}
        >
          <span className="brand-icon" aria-hidden="true">
            🍽️
          </span>
          <div className="brand-text">
            <span className="brand-title">ESSEN</span>
            <span className="brand-subtitle">Online Food Ordering</span>
          </div>
        </button>

        <nav className="nav-links" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-btn ${activeTab === "menu" ? "active" : ""}`}
            onClick={() => onSelectTab("menu")}
          >
            Menu
            <span className="nav-pill" aria-label={`${cartCount} items in cart`}>
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            className={`nav-btn ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => onSelectTab("orders")}
          >
            Order History
            {orderCount > 0 && <span className="nav-pill">{orderCount}</span>}
          </button>

          <button
            type="button"
            className={`nav-btn ${activeTab === "admin" ? "active" : ""}`}
            onClick={() => onSelectTab("admin")}
          >
            Admin Demo
          </button>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

          <button
            type="button"
            className="cart-summary-btn"
            onClick={() => onSelectTab("menu")}
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <span>🛒 Cart</span>
            <span className="cart-count-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
