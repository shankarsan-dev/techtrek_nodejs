import express from 'express';
import { getMe, login, logout, register } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/register', upload.single('kycDocument'), register);
router.post('/login', login);
router.get('/user/profile', protect, getMe);
router.get('/user', protect, getMe); // Alias for frontend compatibility
router.post('/logout', protect, logout);

export default router;
