import express from 'express';
import {
  getAllEstablishments,
  getEstablishmentById,
  createEstablishment,
  updateEstablishment,
  deleteEstablishment,
} from '../controllers/establishmentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getAllEstablishments);
router.get('/:id', getEstablishmentById);
router.post('/', protect, adminOnly, upload.single('image'), createEstablishment);
router.put('/:id', protect, adminOnly, upload.single('image'), updateEstablishment);
router.delete('/:id', protect, adminOnly, deleteEstablishment);

export default router;
