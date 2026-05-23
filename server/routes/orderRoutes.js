import express from 'express';
import { getOrders, placeOrder, updateOrderStatus } from '../controllers/orderController.js';
import { requireRole } from '../middleware/adminMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { orderSchema } from '../validators/productValidators.js';

const router = express.Router();

router.get('/', protect, getOrders);
router.post('/', protect, requireRole('buyer', 'admin'), validate(orderSchema), placeOrder);
router.patch('/:id/status', protect, updateOrderStatus);

export default router;
