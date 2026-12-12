import { ORDER_STATUSES } from "../data/foods";

const TRACKING_STEPS = ["Pending", "Preparing", "Completed"];

function getStatusBadgeClass(status) {
  switch (status) {
    case "Pending":
      return "badge-pending";
    case "Preparing":
      return "badge-preparing";
    case "Completed":
      return "badge-completed";
    case "Cancelled":
      return "badge-cancelled";
    default:
      return "";
  }
}

function OrderDetails({ order, isAdminMode, onUpdateStatus }) {
  if (!order) {
    return (
      <section className="panel-card order-details-panel" aria-label="Order Details">
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">
            🧾
          </span>
          <h3>No Order Selected</h3>
          <p>Choose an order from the list to inspect its items and status.</p>
        </div>
      </section>
    );
  }

  const currentStepIndex = TRACKING_STEPS.indexOf(order.status);

  return (
    <section className="panel-card order-details-panel" aria-label="Order Details">
      <div className="panel-header">
        <div>
          <span className="order-eyebrow">Order Receipt & Tracking</span>
          <h2>{order.orderNumber}</h2>
          <p className="panel-subtitle">
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>

        <span className={`badge ${getStatusBadgeClass(order.status)}`}>
          {order.status}
        </span>
      </div>

      {/* Order Tracking Progress UI */}
      <div className="tracking-card">
        {order.status === "Cancelled" ? (
          <div className="tracking-cancelled">
            <strong>Order Cancelled</strong>
            <span>This order has been cancelled by Admin Demo.</span>
          </div>
        ) : (
          <div className="tracking-steps" aria-label="Order tracking progress">
            {TRACKING_STEPS.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              return (
                <div
                  key={step}
                  className={`tracking-step ${isCompleted ? "done" : ""} ${
                    isCurrent ? "current" : ""
                  }`}
                >
                  <div className="step-dot">{isCompleted ? "✓" : index + 1}</div>
                  <span className="step-label">{step}</span>
                </div>
              );
            })}
          </div>
        )}

        {isAdminMode && (
          <div className="admin-detail-status">
            <label htmlFor="detail-status-select">Admin Demo Status:</label>
            <select
              id="detail-status-select"
              value={order.status}
              onChange={(e) => onUpdateStatus(order.id, e.target.value)}
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Customer Info */}
      <div className="details-section">
        <h3>Customer & Delivery Information</h3>
        <div className="info-grid">
          <div>
            <span className="info-label">Customer</span>
            <strong>{order.customer.name}</strong>
          </div>
          <div>
            <span className="info-label">Phone</span>
            <strong>{order.customer.phone}</strong>
          </div>
          <div>
            <span className="info-label">Payment Method</span>
            <strong>{order.customer.paymentMethod}</strong>
          </div>
          <div>
            <span className="info-label">Delivery Address</span>
            <strong>{order.customer.address}</strong>
          </div>
        </div>
        {order.customer.note && (
          <div className="order-note-box">
            <span className="info-label">Order Note</span>
            <p>{order.customer.note}</p>
          </div>
        )}
      </div>

      {/* Items List */}
      <div className="details-section">
        <h3>Ordered Items ({order.totalQuantity})</h3>
        <div className="details-items-list">
          {order.items.map((item) => (
            <div key={item.id} className="details-item-row">
              <div className="details-item-left">
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>
                    ${item.price.toFixed(2)} × {item.quantity}
                  </span>
                </div>
              </div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Totals */}
      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Fee</span>
          <span>${order.deliveryFee.toFixed(2)}</span>
        </div>
        {order.discountAmount > 0 && (
          <div className="summary-row summary-discount">
            <span>Discount ({order.couponCode})</span>
            <span>-${order.discountAmount.toFixed(2)}</span>
          </div>
        )}
        <div className="summary-divider" />
        <div className="summary-row summary-grand-total">
          <span>Grand Total</span>
          <span>${order.grandTotal.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
}

export default OrderDetails;
