import express from 'express';
import {
    cancelBooking,
    checkInBooking,
    createBooking,
    getOrganizerBookings,
    getUserBookings,
    verifyQrCode
} from '../controllers/bookingController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// User Routes
router.post('/bookings', protect, createBooking);
router.get('/user-bookings', protect, getUserBookings);
router.put('/bookings/:id/cancel', protect, cancelBooking);

// Public/Scanner Routes (maybe should be protected? valid QR check is public-ish but restricted to scanner app usually)
// Laravel route was public for checkInBooking? No, inside auth:api group.
router.post('/check-in', protect, checkInBooking); 
router.post('/verify-qr', protect, verifyQrCode);

// Organizer Routes
router.get('/attendees', protect, authorize('organizer'), getOrganizerBookings);
router.put('/attendees/:bookingId/check-in', protect, authorize('organizer'), checkInBooking); // dedicated route for organizer actions

export default router;
