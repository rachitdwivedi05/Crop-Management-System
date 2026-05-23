import express from 'express';
import { createProduct, getProductById, getProducts, removeProduct, updateProduct } from '../controllers/productController.js';
import { requireRole } from '../middleware/adminMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import { validate } from '../middleware/validate.js';
import { productSchema } from '../validators/productValidators.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, requireRole('farmer', 'admin'), upload.array('images', 5), validate(productSchema), createProduct);
router.put('/:id', protect, requireRole('farmer', 'admin'), updateProduct);
router.delete('/:id', protect, requireRole('farmer', 'admin'), removeProduct);

export default router;
