function ProductGrid({ products, onAddToCart, compact = false }) {
  if (!products.length) {
    return <p className="info-text">No products available in this category.</p>;
  }

  return (
    <div className={compact ? 'product-grid compact' : 'product-grid'}>
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-card-top">
            <span className="product-category">{product.category}</span>
            {product.featured && <span className="featured-tag">Featured</span>}
          </div>

          <h3>{product.name}</h3>
          <p className="product-description">{product.description}</p>

          <div className="product-meta">
            <span className="price">₹{product.price}</span>
            <span className="rating">⭐ {product.rating}</span>
          </div>

          <button className="primary-btn" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </article>
      ))}
    </div>
  );
}

export default ProductGrid;
