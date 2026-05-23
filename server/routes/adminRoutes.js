import express from 'express';
import { adminAnalytics, deleteUser, getUsers } from '../controllers/adminController.js';
import { adminOnly } from '../middleware/adminMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/users', protect, adminOnly, getUsers);
router.delete('/user/:id', protect, adminOnly, deleteUser);
router.get('/analytics', protect, adminOnly, adminAnalytics);

export default router;
