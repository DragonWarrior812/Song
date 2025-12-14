import express from 'express';
import { createClassifier, getEmployees, getClaProcesses, getClaCategories, getClassifiers } from '../controllers/classifierController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.use(authenticateToken);

router.post('/', createClassifier);
router.get('/', getClassifiers);
router.get('/employees', getEmployees);
router.get('/getClaProcesses', getClaProcesses);
router.get('/getClaCategories', getClaCategories);

export default router;