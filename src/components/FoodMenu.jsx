import FoodCard from "./FoodCard";

function FoodMenu({
  foods,
  onAddToCart,
  favorites = [],
  onToggleFavorite,
  userRatings = {},
  onRateFood,
}) {
  if (foods.length === 0) {
    return (
      <div className="empty-state menu-empty-state">
        <span className="empty-icon" aria-hidden="true">
          🥗
        </span>
        <h3>No matching dishes found</h3>
        <p>
          Try adjusting your search term, selecting another category, or
          clearing the favorites filter.
        </p>
      </div>
    );
  }

  return (
    <div className="food-menu-grid">
      {foods.map((food) => (
        <FoodCard
          key={food.id}
          food={food}
          onAddToCart={onAddToCart}
          isFavorite={favorites.includes(food.id)}
          onToggleFavorite={onToggleFavorite}
          userRating={userRatings[food.id] || 0}
          onRateFood={onRateFood}
        />
      ))}
    </div>
  );
}

export default FoodMenu;
