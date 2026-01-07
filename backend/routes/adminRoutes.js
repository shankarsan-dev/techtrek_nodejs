import express from 'express';
import {
    deleteEventAdmin,
    getAllUsers,
    getOrganizers,
    getRecentActivity,
    getStats,
    updateOrganizerStatus
} from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes require admin
router.use(protect);
router.use(authorize('admin'));

router.get('/stats/:period?', getStats);
router.get('/recent-activity', getRecentActivity);
router.get('/get-users', getAllUsers);
router.get('/users/normal', getAllUsers); // reuse same? Laravel had separate. getAllUsers handles role filter.
router.get('/get-organizers', getOrganizers);
router.post('/approve', updateOrganizerStatus); 
router.delete('/events/:id', deleteEventAdmin);

export default router;
