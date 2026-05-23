import express from 'express';
import { getFarmerProfiles, upsertFarmerProfile, verifyFarmer } from '../controllers/farmerController.js';
import { adminOnly, requireRole } from '../middleware/adminMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getFarmerProfiles);
router.put('/me', protect, requireRole('farmer', 'admin'), upsertFarmerProfile);
router.patch('/:id/verify', protect, adminOnly, verifyFarmer);

export default router;
