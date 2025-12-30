import express from 'express';
import { getStatuses, getSuppliers, getTrails, getOrigins, getPackagings } from '../controllers/trailsController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.use(authenticateToken);
router.get('/statuses', getStatuses);
router.get('/suppliers', getSuppliers);
router.get('/origins', getOrigins);
router.get('/packagings', getPackagings);
router.get('/', getTrails);

export default router;