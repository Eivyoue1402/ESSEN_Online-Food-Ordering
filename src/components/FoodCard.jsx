import { useState } from "react";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#f3f4f6"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="28" fill="#9ca3af">🍽️ Food Image</text>
    </svg>`
  );

function FoodCard({
  food,
  onAddToCart,
  isFavorite = false,
  onToggleFavorite,
  userRating = 0,
  onRateFood,
}) {
  const [imgSrc, setImgSrc] = useState(food.image);

  return (
    <article className={`food-card ${!food.available ? "is-unavailable" : ""}`}>
      <div className="food-card-media">
        <img
          src={imgSrc}
          alt={food.name}
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />

        <span
          className={`badge availability-badge ${
            food.available ? "badge-available" : "badge-unavailable"
          }`}
        >
          {food.available ? "Available" : "Unavailable"}
        </span>

        {onToggleFavorite && (
          <button
            type="button"
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={() => onToggleFavorite(food.id)}
            aria-label={
              isFavorite
                ? `Remove ${food.name} from favorites`
                : `Add ${food.name} to favorites`
            }
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>
        )}
      </div>

      <div className="food-card-body">
        <div className="food-card-meta">
          <span className="food-category-tag">{food.category}</span>
          <span className="food-id-tag">{food.id}</span>
        </div>

        <h3 className="food-title">{food.name}</h3>
        <p className="food-description">{food.description}</p>

        <div className="food-rating-row" aria-label={`Rating ${food.rating} out of 5`}>
          <div className="star-buttons">
            {[1, 2, 3, 4, 5].map((star) => {
              const activeValue = userRating || Math.round(food.rating);
              return (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${star <= activeValue ? "filled" : ""}`}
                  onClick={() => onRateFood && onRateFood(food.id, star)}
                  aria-label={`Rate ${food.name} ${star} star${star > 1 ? "s" : ""}`}
                  title={`Rate ${star} star${star > 1 ? "s" : ""}`}
                >
                  ★
                </button>
              );
            })}
          </div>
          <span className="rating-text">
            {food.rating.toFixed(1)} ({food.ratingCount})
          </span>
        </div>

        <div className="food-card-footer">
          <span className="food-price">${food.price.toFixed(2)}</span>

          <button
            type="button"
            className="btn btn-primary add-cart-btn"
            onClick={() => onAddToCart(food)}
            disabled={!food.available}
          >
            {food.available ? "+ Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
