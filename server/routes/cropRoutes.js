import express from 'express';
import { createCrop, deleteCrop, getCropById, getCrops, updateCrop } from '../controllers/cropController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getCrops).post(protect, upload.single('cropImage'), createCrop);
router.route('/:id').get(protect, getCropById).put(protect, upload.single('cropImage'), updateCrop).delete(protect, deleteCrop);

export default router;
