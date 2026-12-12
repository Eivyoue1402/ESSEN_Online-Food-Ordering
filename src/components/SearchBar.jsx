function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-bar">
      <span className="search-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        className="search-input"
        placeholder="Search food by name or description..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Search food"
      />
      {searchTerm && (
        <button
          type="button"
          className="search-clear-btn"
          onClick={() => onSearch("")}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
