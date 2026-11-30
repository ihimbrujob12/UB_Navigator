import express from 'express';
import {
  getAllGuides,
  getGuideBySlug,
  getFeaturedGuides,
  createGuide,
  updateGuide,
  deleteGuide,
} from '../controllers/guideController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.get('/', getAllGuides);
router.get('/featured', getFeaturedGuides);
router.get('/:slug', getGuideBySlug);
router.post('/', protect, adminOnly, createGuide);
router.put('/:id', protect, adminOnly, updateGuide);
router.delete('/:id', protect, adminOnly, deleteGuide);

export default router;
