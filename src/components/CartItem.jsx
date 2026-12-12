function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const itemSubtotal = (item.price * item.quantity).toFixed(2);

  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.name}
        className="cart-item-img"
      />

      <div className="cart-item-info">
        <div className="cart-item-top">
          <h4>{item.name}</h4>
          <button
            type="button"
            className="cart-remove-btn"
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.name} from cart`}
            title="Remove item"
          >
            ✕
          </button>
        </div>

        <p className="cart-item-unit">${item.price.toFixed(2)} each</p>

        <div className="cart-item-controls">
          <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onDecrease(item.id)}
              aria-label={`Decrease quantity of ${item.name}`}
            >
              −
            </button>
            <span className="qty-value">{item.quantity}</span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onIncrease(item.id)}
              aria-label={`Increase quantity of ${item.name}`}
            >
              +
            </button>
          </div>

          <span className="cart-item-total">${itemSubtotal}</span>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
