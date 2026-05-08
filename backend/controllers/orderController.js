import { bakeryProducts } from '../data/products.js';
import { orders } from '../data/orders.js';

function calculateOrderTotal(items) {
  let total = 0;

  for (const orderItem of items) {
    const product = bakeryProducts.find((item) => item.id === orderItem.productId);

    if (product) {
      total += product.price * orderItem.quantity;
    }
  }

  return total;
}

export function getOrders(req, res) {
  res.json({ orders });
}

export function createOrder(req, res) {
  const { items } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Order must contain at least one item.' });
  }

  const invalidItem = items.find((item) => !item.productId || !item.quantity || item.quantity < 1);

  if (invalidItem) {
    return res.status(400).json({ message: 'Invalid product or quantity in order.' });
  }

  const total = calculateOrderTotal(items);
  const newOrder = {
    id: orders.length + 1,
    items,
    total,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  return res.status(201).json({ message: 'Order placed successfully.', order: newOrder });
}
