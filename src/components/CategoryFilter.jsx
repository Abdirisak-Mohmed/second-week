function CategoryFilter({ categories, activeCategory, setActiveCategory }) {
  return (
    <div className="categories">
      {categories.map((label) => (
        <button
          key={label}
          type="button"
          className={
            activeCategory === label
              ? "category-btn active"
              : "category-btn"
          }
          onClick={() => setActiveCategory(label)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
