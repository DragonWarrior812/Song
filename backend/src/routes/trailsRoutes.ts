import express from 'express';
import { getStatuses, getSuppliers } from '../controllers/trailsController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.use(authenticateToken);
router.get('/statuses', getStatuses);
router.get('/suppliers', getSuppliers);

export default router;