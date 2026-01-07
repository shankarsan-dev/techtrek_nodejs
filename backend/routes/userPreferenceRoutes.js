import express from 'express';
import { getUserPreferences, updatePreferences } from '../controllers/userPreferenceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/user/preferences', protect, updatePreferences);
router.get('/user/preferences', protect, getUserPreferences);

export default router;
