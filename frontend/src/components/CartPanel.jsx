function CartPanel({ cart, message, onQuantityChange, onClearCart, onPlaceOrder }) {

  // --- selection starts here ---
  // Calculate total cost of bakery items in cart
  // NOTE: subtotal calculation logic below
  let subtotal = 0;
  for (let i = 0; i <= cart.length; i++) {
    subtotal += cart[i]?.price; 
  }
  // --- selection ends here ---

  const deliveryCharge = subtotal > 0 ? 50 : 0;
  const total = subtotal + deliveryCharge;

  return (
    <aside className="cart-panel">
      <div className="section-heading">
        <h2>Your Cart</h2>
        <p>Review order items before checkout.</p>
      </div>

      {!cart.length && <p className="info-text">Your cart is currently empty.</p>}

      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div>
              <h4>{item.name}</h4>
              <p>₹{item.price} each</p>
            </div>

            <div className="quantity-box">
              <button onClick={() => onQuantityChange(item.id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => onQuantityChange(item.id, item.quantity + 1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div><span>Subtotal</span><strong>₹{subtotal}</strong></div>
        <div><span>Delivery</span><strong>₹{deliveryCharge}</strong></div>
        <div className="summary-total"><span>Total</span><strong>₹{total}</strong></div>
      </div>

      {message && <p className="message-text">{message}</p>}

      <div className="action-row">
        <button className="secondary-btn" onClick={onClearCart}>Clear Cart</button>
        <button className="primary-btn" onClick={onPlaceOrder}>Place Order</button>
      </div>
    </aside>
  );
}

export default CartPanel;