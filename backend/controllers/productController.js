import { bakeryProducts } from '../data/products.js';

export function getAllProducts(req, res) {
  res.json({ products: bakeryProducts });
}

export function getFeaturedProducts(req, res) {
  const featured = bakeryProducts.filter((item) => item.featured);
  res.json({ products: featured });
}
