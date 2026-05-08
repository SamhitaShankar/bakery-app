function Header({ cartCount }) {
  return (
    <header className="site-header">
      <div className="brand-block">
        <div className="brand-icon">BB</div>
        <div>
          <h2>Bakery Bliss</h2>
          <p>Fresh pastries and handcrafted desserts</p>
        </div>
      </div>

      <div className="cart-badge">
        <span>Cart</span>
        <strong>{cartCount}</strong>
      </div>
    </header>
  );
}

export default Header;
