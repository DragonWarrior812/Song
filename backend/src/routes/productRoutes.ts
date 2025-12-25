import express from 'express';
import { getCategories, getProducts, createProduct } from '../controllers/productController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.use(authenticateToken);

router.post('/', createProduct);
router.get('/', getProducts);
router.get('/categories', getCategories);

export default router;