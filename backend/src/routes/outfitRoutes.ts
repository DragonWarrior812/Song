import express from 'express';
import {
  getAllOutfits,
  getOutfitById,
  createOutfit,
  updateOutfit,
  deleteOutfit
} from '../controllers/outfitController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

router.get('/', getAllOutfits);
router.get('/:id', getOutfitById);
router.post('/', createOutfit);
router.put('/:id', updateOutfit);
router.delete('/:id', deleteOutfit);

export default router;
