import express from 'express';
import { diseaseHistory, uploadDiseaseImage } from '../controllers/diseaseController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/upload', protect, upload.single('image'), uploadDiseaseImage);
router.get('/history', protect, diseaseHistory);

export default router;
