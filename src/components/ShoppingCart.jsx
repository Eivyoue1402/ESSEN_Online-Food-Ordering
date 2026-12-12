import { useState } from "react";
import CartItem from "./CartItem";

function ShoppingCart({
  cartItems,
  totalQuantity,
  subtotal,
  deliveryFee,
  discountAmount,
  grandTotal,
  appliedCoupon,
  couponError,
  onIncrease,
  onDecrease,
  onRemove,
  onClearCart,
  onApplyCoupon,
  onRemoveCoupon,
}) {
  const [couponInput, setCouponInput] = useState("");

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    onApplyCoupon(couponInput);
  };

  return (
    <section className="panel-card shopping-cart" aria-label="Shopping Cart">
      <div className="panel-header">
        <div>
          <h2>Shopping Cart</h2>
          <p className="panel-subtitle">
            {totalQuantity} {totalQuantity === 1 ? "item" : "items"} selected
          </p>
        </div>

        {cartItems.length > 0 && (
          <button
            type="button"
            className="btn-text-danger"
            onClick={onClearCart}
          >
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-state cart-empty-state">
          <span className="empty-icon" aria-hidden="true">
            🛒
          </span>
          <h3>Your cart is empty</h3>
          <p>Add delicious dishes from the menu to start your order.</p>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>

          <div className="coupon-box">
            {appliedCoupon ? (
              <div className="coupon-applied">
                <div>
                  <span className="coupon-tag">{appliedCoupon.code}</span>
                  <span className="coupon-desc">{appliedCoupon.label}</span>
                </div>
                <button
                  type="button"
                  className="btn-text-danger"
                  onClick={() => {
                    onRemoveCoupon();
                    setCouponInput("");
                  }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <form className="coupon-form" onSubmit={handleCouponSubmit}>
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Promo code (SAVE10, FOOD2, FREEDEL)"
                  aria-label="Discount coupon code"
                />
                <button type="submit" className="btn btn-secondary">
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="field-error">{couponError}</p>}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Total Quantity</span>
              <span>{totalQuantity}</span>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="summary-row summary-discount">
                <span>Discount ({appliedCoupon?.code})</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="summary-divider" />
            <div className="summary-row summary-grand-total">
              <span>Grand Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default ShoppingCart;
