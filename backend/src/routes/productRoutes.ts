import express from 'express';
import { getCategories } from '../controllers/productController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.use(authenticateToken);

//router.post('/', createProducts);
//router.get('/', getClassifiers);
router.get('/categories', getCategories);
// router.get('/getClaProcesses', getClaProcesses);
// router.get('/getClaCategories', getClaCategories);

export default router;