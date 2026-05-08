import express from 'express';
import { getAllProducts, getFeaturedProducts } from '../controllers/productController.js';

const router = express.Router();

router.get('/', getAllProducts);
router.get('/featured', getFeaturedProducts);

export default router;
