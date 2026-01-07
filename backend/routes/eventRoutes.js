import express from 'express';
import {
    createEvent,
    getEventById,
    getEvents,
    getNearestEvents,
    getOrganizerEventById,
    getOrganizerEvents,
    getRecommendedEvents,
    getUpcomingEvents,
    updateEvent
} from '../controllers/eventController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Public Routes
router.get('/', getEvents);
router.get('/upcoming', getUpcomingEvents);
router.get('/nearest', getNearestEvents);
router.get('/:id', getEventById); // This might conflict with 'upcoming' if not careful with ordering.
// Express matches in order. So specific paths must come before /:id parameter routes.
// /upcoming and /nearest MUST be defined BEFORE /:id

// Protected / Organizer Routes
router.post('/', protect, authorize('organizer'), upload.single('featured_image'), createEvent);
router.get('/organizer/events', protect, authorize('organizer'), getOrganizerEvents);
router.get('/organizer/events/:id', protect, authorize('organizer'), getOrganizerEventById);
router.put('/organizer/events/:id', protect, authorize('organizer'), upload.single('featured_image'), updateEvent);

// User Routes
router.get('/recommended-events', protect, getRecommendedEvents); // protect needed to identify user

export default router;
