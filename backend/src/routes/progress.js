import express from 'express';
import {
  getMyGuides,
  startGuide,
  updateProgress,
  resetProgress,
} from '../controllers/progressController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/my-guides', protect, getMyGuides);
router.post('/start/:guideId', protect, startGuide);
router.put('/update/:guideId', protect, updateProgress);
router.delete('/reset/:guideId', protect, resetProgress);

export default router;
