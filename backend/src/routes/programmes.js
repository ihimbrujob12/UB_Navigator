import express from 'express';
import {
  getAllProgrammes,
  getProgrammeById,
  createProgramme,
  updateProgramme,
  deleteProgramme,
} from '../controllers/programmeController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.get('/', getAllProgrammes);
router.get('/:id', getProgrammeById);
router.post('/', protect, adminOnly, createProgramme);
router.put('/:id', protect, adminOnly, updateProgramme);
router.delete('/:id', protect, adminOnly, deleteProgramme);

export default router;
