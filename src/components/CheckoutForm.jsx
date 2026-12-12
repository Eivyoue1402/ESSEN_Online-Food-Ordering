function CheckoutForm({
  customerInfo,
  formErrors,
  isCartEmpty,
  grandTotal,
  onChange,
  onSubmit,
}) {
  return (
    <section className="panel-card checkout-card" aria-label="Checkout Form">
      <div className="panel-header">
        <div>
          <h2>Checkout Details</h2>
          <p className="panel-subtitle">
            Enter your delivery and payment information
          </p>
        </div>
      </div>

      <form className="checkout-form" onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="customer-name">
            Customer Name <span className="required-mark">*</span>
          </label>
          <input
            id="customer-name"
            type="text"
            value={customerInfo.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="e.g. Sokha Dara"
            className={formErrors.name ? "input-error" : ""}
            aria-invalid={Boolean(formErrors.name)}
          />
          {formErrors.name && (
            <p className="field-error" role="alert">
              {formErrors.name}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="customer-phone">
            Phone Number <span className="required-mark">*</span>
          </label>
          <input
            id="customer-phone"
            type="tel"
            value={customerInfo.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="e.g. 012 345 678"
            className={formErrors.phone ? "input-error" : ""}
            aria-invalid={Boolean(formErrors.phone)}
          />
          {formErrors.phone && (
            <p className="field-error" role="alert">
              {formErrors.phone}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="customer-address">
            Delivery Address <span className="required-mark">*</span>
          </label>
          <textarea
            id="customer-address"
            rows="2"
            value={customerInfo.address}
            onChange={(e) => onChange("address", e.target.value)}
            placeholder="House No., Street, Sangkat/District, City"
            className={formErrors.address ? "input-error" : ""}
            aria-invalid={Boolean(formErrors.address)}
          />
          {formErrors.address && (
            <p className="field-error" role="alert">
              {formErrors.address}
            </p>
          )}
        </div>

        <div className="form-group">
          <span className="field-label">
            Payment Method <span className="required-mark">*</span>
          </span>
          <div className="payment-options">
            <label
              className={`payment-option ${
                customerInfo.paymentMethod === "Cash on Delivery"
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="Cash on Delivery"
                checked={customerInfo.paymentMethod === "Cash on Delivery"}
                onChange={(e) => onChange("paymentMethod", e.target.value)}
              />
              <span>💵 Cash on Delivery</span>
            </label>

            <label
              className={`payment-option ${
                customerInfo.paymentMethod === "Bank Transfer" ? "selected" : ""
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="Bank Transfer"
                checked={customerInfo.paymentMethod === "Bank Transfer"}
                onChange={(e) => onChange("paymentMethod", e.target.value)}
              />
              <span>🏦 Bank Transfer</span>
            </label>
          </div>
          {formErrors.paymentMethod && (
            <p className="field-error" role="alert">
              {formErrors.paymentMethod}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="order-note">Order Note (Optional)</label>
          <input
            id="order-note"
            type="text"
            value={customerInfo.note}
            onChange={(e) => onChange("note", e.target.value)}
            placeholder="e.g. Less spicy, call upon arrival"
          />
        </div>

        {formErrors.cart && (
          <p className="field-error" role="alert">
            {formErrors.cart}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary submit-order-btn"
          disabled={isCartEmpty}
        >
          {isCartEmpty
            ? "Add Items to Checkout"
            : `Place Order • $${grandTotal.toFixed(2)}`}
        </button>
      </form>
    </section>
  );
}

export default CheckoutForm;
