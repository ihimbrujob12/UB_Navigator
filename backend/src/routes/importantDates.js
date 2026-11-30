import express from 'express';
import {
  getDates,
  createDate,
  updateDate,
  deleteDate,
} from '../controllers/dateController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.get('/', getDates);
router.post('/', protect, adminOnly, createDate);
router.put('/:id', protect, adminOnly, updateDate);
router.delete('/:id', protect, adminOnly, deleteDate);

export default router;
