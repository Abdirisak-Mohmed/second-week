import { Search, SlidersHorizontal } from "lucide-react";

function SearchBar({ search, setSearch, onToggleFilter, isFilterVisible }) {
  return (
    <div className="search-row">
      <div className="search-wrap">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search articles..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <button
        type="button"
        className={`filter-btn ${isFilterVisible ? "active" : ""}`}
        onClick={onToggleFilter}
        aria-pressed={isFilterVisible}
      >
        <SlidersHorizontal size={18} />
        Filter
      </button>
    </div>
  );
}

export default SearchBar;
