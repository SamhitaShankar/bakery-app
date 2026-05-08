import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import CartPanel from './components/CartPanel';
import Footer from './components/Footer';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/products`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data.products || []);
        setStatus('ready');
      })
      .catch(() => {
        setStatus('error');
      });
  }, []);

  const categories = useMemo(() => {
    const values = Array.from(new Set(items.map((item) => item.category)));
    return ['All', ...values];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const featuredItems = useMemo(
    () => items.filter((item) => item.featured).slice(0, 3),
    [items]
  );

  const addToCart = (product) => {
    setMessage('');
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, nextQuantity) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: nextQuantity } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
    setMessage('');
  };

  const placeOrder = async () => {
    if (!cart.length) {
      setMessage('Please add at least one item to the cart.');
      return;
    }

    const payload = {
      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity
      }))
    };

    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || 'Unable to place order.');
        return;
      }

      setMessage(`Order #${data.order.id} placed successfully!`);
      setCart([]);
    } catch (error) {
      setMessage('Server error while placing order.');
    }
  };

  return (
    <div className="page-shell">
      <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />

      <main className="main-layout">
        <section className="hero-card">
          <div>
            <p className="eyebrow">Freshly baked every day</p>
            <h1>Bakery Bliss</h1>
            <p className="hero-copy">
              Explore artisan breads, pastries, cakes, and desserts from our bakery collection.
            </p>
          </div>
          <div className="hero-highlights">
            <div className="pill">Daily specials</div>
            <div className="pill">Seasonal desserts</div>
            <div className="pill">Pickup orders</div>
          </div>
        </section>

        <section className="featured-section">
          <div className="section-heading">
            <h2>Featured Items</h2>
            <p>Popular customer favorites from the bakery.</p>
          </div>
          <ProductGrid products={featuredItems} onAddToCart={addToCart} compact />
        </section>

        <section className="content-area">
          <div className="menu-panel">
            <div className="section-heading">
              <h2>Menu</h2>
              <p>Browse by category and add items to your cart.</p>
            </div>

            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />

            {status === 'loading' && <p className="info-text">Loading bakery items...</p>}
            {status === 'error' && (
              <p className="error-text">Unable to load products. Please check the backend server.</p>
            )}
            {status === 'ready' && (
              <ProductGrid products={filteredItems} onAddToCart={addToCart} />
            )}
          </div>

          <CartPanel
            cart={cart}
            message={message}
            onQuantityChange={updateQuantity}
            onClearCart={clearCart}
            onPlaceOrder={placeOrder}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
