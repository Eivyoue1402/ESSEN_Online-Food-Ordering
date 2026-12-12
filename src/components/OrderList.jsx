import { useState } from "react";
import { ORDER_STATUSES } from "../data/foods";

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

function OrderList({
  orders,
  selectedOrderId,
  onSelectOrder,
  isAdminMode,
  onUpdateStatus,
  onExportCSV,
  foods = [],
  onToggleFoodAvailability,
}) {
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders =
    statusFilter === "All"
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const preparingCount = orders.filter((o) => o.status === "Preparing").length;
  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.grandTotal, 0);

  return (
    <section className="panel-card order-list-panel" aria-label="Order History">
      <div className="panel-header">
        <div>
          <h2>{isAdminMode ? "Admin Dashboard" : "Order History"}</h2>
          <p className="panel-subtitle">
            {isAdminMode
              ? "Manage incoming order statuses and menu availability"
              : "Select an order to view full receipt and live status tracking"}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExportCSV}
          disabled={orders.length === 0}
        >
          ⬇ Export CSV
        </button>
      </div>

      {isAdminMode && (
        <div className="admin-metrics-grid">
          <div className="metric-card">
            <span className="metric-label">Total Orders</span>
            <strong className="metric-value">{orders.length}</strong>
          </div>
          <div className="metric-card">
            <span className="metric-label">Pending / Preparing</span>
            <strong className="metric-value">
              {pendingCount + preparingCount}
            </strong>
          </div>
          <div className="metric-card">
            <span className="metric-label">Active Revenue</span>
            <strong className="metric-value">${totalRevenue.toFixed(2)}</strong>
          </div>
        </div>
      )}

      <div className="order-status-tabs" role="tablist" aria-label="Filter orders by status">
        {["All", ...ORDER_STATUSES].map((status) => (
          <button
            key={status}
            type="button"
            className={`status-tab-btn ${
              statusFilter === status ? "active" : ""
            }`}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">
            📦
          </span>
          <h3>No orders found</h3>
          <p>
            {orders.length === 0
              ? "Place your first order from the Food Menu to see it here."
              : `No orders match the "${statusFilter}" filter.`}
          </p>
        </div>
      ) : (
        <div className="orders-list">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className={`order-list-card ${
                selectedOrderId === order.id ? "selected" : ""
              }`}
              onClick={() => onSelectOrder(order)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectOrder(order);
                }
              }}
            >
              <div className="order-card-top">
                <div>
                  <span className="order-number">{order.orderNumber}</span>
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-card-bottom">
                <div>
                  <strong>{order.customer.name}</strong>
                  <span className="order-meta-text">
                    {" "}
                    • {order.totalQuantity}{" "}
                    {order.totalQuantity === 1 ? "item" : "items"} •{" "}
                    {order.customer.paymentMethod}
                  </span>
                </div>
                <strong className="order-card-total">
                  ${order.grandTotal.toFixed(2)}
                </strong>
              </div>

              {isAdminMode && (
                <div
                  className="admin-inline-control"
                  onClick={(e) => e.stopPropagation()}
                >
                  <label htmlFor={`status-${order.id}`}>Update Status:</label>
                  <select
                    id={`status-${order.id}`}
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
          ))}
        </div>
      )}

      {isAdminMode && foods.length > 0 && (
        <div className="admin-stock-section">
          <h3>Menu Stock Availability</h3>
          <div className="admin-stock-grid">
            {foods.map((food) => (
              <div key={food.id} className="stock-toggle-row">
                <div>
                  <strong>{food.name}</strong>
                  <span>${food.price.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  className={`badge-toggle ${
                    food.available ? "badge-available" : "badge-unavailable"
                  }`}
                  onClick={() => onToggleFoodAvailability(food.id)}
                >
                  {food.available ? "Available" : "Unavailable"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default OrderList;
