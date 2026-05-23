import express from 'express';
import { adminLogin, login, logout, profile, register, updateProfile } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, registerSchema } from '../validators/authValidators.js';

const router = express.Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/admin-login', validate(loginSchema), adminLogin);
router.post('/logout', logout);
router.get('/profile', protect, profile);
router.put('/profile', protect, upload.single('avatar'), updateProfile);

export default router;
