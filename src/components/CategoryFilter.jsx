function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  showFavoritesOnly,
  onToggleFavoritesOnly,
  favoritesCount,
}) {
  return (
    <div className="category-filter" role="group" aria-label="Filter food by category">
      <div className="category-pills">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-btn ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <button
        type="button"
        className={`favorite-filter-btn ${showFavoritesOnly ? "active" : ""}`}
        onClick={onToggleFavoritesOnly}
        aria-pressed={showFavoritesOnly}
      >
        <span>{showFavoritesOnly ? "❤️" : "🤍"} Favorites</span>
        {favoritesCount > 0 && (
          <span className="fav-count">{favoritesCount}</span>
        )}
      </button>
    </div>
  );
}

export default CategoryFilter;
