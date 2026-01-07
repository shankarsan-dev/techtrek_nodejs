import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import UserPreference from '../models/UserPreference.js';

// @desc    Get user bookings
// @route   GET /api/user-bookings
// @access  Private
export const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user_id: req.user._id })
            .populate('event_id')
            .populate('ticket_id')
            .sort({ createdAt: -1 });

        const formattedBookings = bookings.map(booking => {
            const event = booking.event_id || {};
            const ticket = booking.ticket_id || {};
            const ticketPrice = ticket.price || 0;
            const quantity = booking.quantity || 1;

            return {
                id: booking._id,
                eventName: event.title || 'Unknown Event',
                date: event.start_date,
                time: event.start_time,
                location: event.event_type == 'offline' ? event.location : 'Online',
                status: booking.status.charAt(0).toUpperCase() + booking.status.slice(1),
                ticketType: ticket.name || 'General Ticket',
                ticketPrice: ticketPrice.toFixed(2),
                tickets: quantity,
                totalPrice: (ticketPrice * quantity).toFixed(2),
                qr_code: booking.qr_code,
                event_id: event._id,
                user_id: booking.user_id
            };
        });

        res.json({ bookings: formattedBookings });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create Booking
// @route   POST /api/bookings
export const createBooking = async (req, res) => {
    try {
        const { event_id, ticket_id, user_id, quantity = 1 } = req.body;

        // Validation
        if (!event_id || !ticket_id || !user_id) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const ticket = await Ticket.findById(ticket_id);
        if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

        const isUnlimited = ticket.quantity === null || ticket.quantity === undefined; // dependent on seed/create logic
        // My Model default is Number, so check schema. If undefined in DB it might be null.
        
        // Check capacity
        const sold = ticket.sold || 0;
        const capacity = ticket.quantity || 0;
        
        if (!isUnlimited && (capacity - sold) < quantity) {
             return res.status(400).json({ success: false, message: `Only ${capacity - sold} seats available` });
        }

        const booking = await Booking.create({
            event_id,
            ticket_id,
            user_id,
            quantity,
            qr_code: randomUUID(),
            checked_in: false,
            status: 'active'
        });

        // Update Ticket Sold count
        // Note: Concurrent changes might need atomic increment. Mongoose $inc is atomic.
        await Ticket.findByIdAndUpdate(ticket_id, { $inc: { sold: quantity } });

        // Update User Preferences
        const event = await Event.findById(event_id);
        if (event && event.tags && event.tags.length > 0) {
            await UserPreference.incrementTags(user_id, event.tags, 'booking', 5);
        }

        res.json({ success: true, booking });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Cancel Booking
// @route   PUT /api/bookings/:id/cancel
export const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        if (booking.user_id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Forbidden' });
        }

        booking.status = 'cancelled';
        await booking.save();

        // Decrement sold count
        // Only if sold > 0, handled by logic or atomic update with condition
        await Ticket.updateOne(
            { _id: booking.ticket_id, sold: { $gt: 0 } },
            { $inc: { sold: - (booking.quantity || 1) } }
        );

        // Decrement preferences
        const event = await Event.findById(booking.event_id);
        if (event && event.tags && event.tags.length > 0) {
             await UserPreference.incrementTags(req.user._id, event.tags, 'booking', -3);
        }

        res.json({ message: 'Booking cancelled successfully' });

    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Check In
// @route   POST /api/check-in
export const checkInBooking = async (req, res) => {
    try {
        const { qr_code } = req.body;
        const booking = await Booking.findOne({ qr_code });

        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });

        if (booking.status === 'checked_in') {
             return res.status(400).json({ success: false, message: 'Ticket already checked in.' });
        }

         if (booking.status !== 'active') {
             return res.status(400).json({ success: false, message: 'Booking is not active or has been cancelled.' });
        }

        booking.status = 'checked_in';
        booking.checked_in = true;
        await booking.save();

        res.json({ success: true, message: 'Booking successfully checked in.', booking });

    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Verify QR
// @route   POST /api/verify-qr
export const verifyQrCode = async (req, res) => {
    try {
         const { qr_code } = req.body;
         const booking = await Booking.findOne({ qr_code, status: 'active' })
            .populate('user_id', 'name email')
            .populate('event_id', 'title location start_date start_time')
            .populate('ticket_id', 'name price');

         if (!booking) {
             return res.status(404).json({ success: false, message: 'Invalid or inactive ticket.' });
         }

         res.json({
             success: true,
             message: 'Ticket verified successfully.',
             data: {
                 user: { id: booking.user_id._id, name: booking.user_id.name, email: booking.user_id.email },
                 event: { id: booking.event_id._id, title: booking.event_id.title, location: booking.event_id.location, start_date: booking.event_id.start_date, start_time: booking.event_id.start_time },
                 ticket: { id: booking.ticket_id._id, name: booking.ticket_id.name, price: booking.ticket_id.price },
                 booking: { id: booking._id, status: booking.status, quantity: booking.quantity, qr_code: booking.qr_code, created_at: booking.createdAt }
             }
         });

    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};

// @desc Get Organizer Bookings (Attendees)
// @route GET /api/attendees
export const getOrganizerBookings = async (req, res) => {
    try {
        const organizer = req.user;
        // Find all events by organizer
        const events = await Event.find({ organizer_id: organizer._id }).select('_id');
        const eventIds = events.map(e => e._id);

        // Find bookings for these events
        const bookings = await Booking.find({ event_id: { $in: eventIds } })
             .populate('user_id', 'name email')
             .populate('event_id', 'title')
             .populate('ticket_id', 'name price')
             .sort({ createdAt: -1 });

        // Transform if needed to match Laravel response structure or frontend expectation
        res.json({ bookings });

    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
}
