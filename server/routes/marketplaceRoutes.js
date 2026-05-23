import express from 'express';
import { createMarketplaceItem, getMarketplaceItems } from '../controllers/marketplaceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getMarketplaceItems).post(protect, createMarketplaceItem);

export default router;
