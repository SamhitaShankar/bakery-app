function CategoryFilter({ categories, selectedCategory, onSelect }) {
  return (
    <div className="filter-row">
      {categories.map((category) => (
        <button
          key={category}
          className={category === selectedCategory ? 'filter-btn active' : 'filter-btn'}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
