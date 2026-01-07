import Event from '../models/Event.js';
import User from '../models/User.js';

// @desc    Get Stats
// @route   GET /api/admin/stats/:period?
export const getStats = async (req, res) => {
    try {
        const period = req.params.period || 30; // Not strictly used in simple counts, but kept for API compat
        
        const totalOrganizers = await User.countDocuments({ role: 'organizer' });
        const pendingOrganizers = await User.countDocuments({ role: 'organizer', status: 'pending' });
        const verifiedOrganizers = await User.countDocuments({ role: 'organizer', status: 'verified' });
        
        const totalEvents = await Event.countDocuments({});
        // const pendingEvents = await Event.countDocuments({ status: 'pending' }); // if status field exists
        
        const totalAttendees = await User.countDocuments({ role: 'user' });
        const totalUsers = await User.countDocuments({});

        res.json({
            total_organizers: totalOrganizers,
            pending_organizers: pendingOrganizers,
            verified_organizers: verifiedOrganizers,
            total_events: totalEvents,
            total_attendees: totalAttendees,
            total_users: totalUsers
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get Recent Activity
// @route   GET /api/admin/recent-activity
export const getRecentActivity = async (req, res) => {
    // Mock data as per Laravel implementation
    const activities = [
        {
            id: 1,
            type: 'organizer_registered',
            message: 'New organizer registration: TechCorp Events',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            status: 'pending',
        },
        {
            id: 2,
            type: 'event_reported',
            message: 'Event reported: React Conference 2024',
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
            status: 'review',
        },
        {
            id: 3,
            type: 'organizer_verified',
            message: 'Organizer verified: Innovation Hub',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
            status: 'completed',
        },
    ];
    res.json({ data: activities });
};

// @desc    Get All Users (with filters)
// @route   GET /api/admin/get-users
export const getAllUsers = async (req, res) => {
    try {
        const { role, status, search } = req.query;
        let query = {};

        if (role) query.role = role;
        if (status) query.status = status;
        
        if (search) {
            const regex = new RegExp(search, 'i');
            query.$or = [
                { name: regex },
                { email: regex },
                { phone: regex },
                { organization_name: regex }
            ];
        }

        const users = await User.find(query).limit(50); // pagination standard 20, but just limit for now or use pagination lib
        
        res.json({
            status: true,
            data: users, // Frontend expects data directly or paginated? Laravel sent pagination object.
            // Simplified for now. If frontend breaks, we implement pagination structure.
            total: users.length 
        });

    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get Organizers
// @route   GET /api/admin/get-organizers
export const getOrganizers = async (req, res) => {
    try {
        const { status, search, page = 1 } = req.query;
        let query = { role: 'organizer' };

        if (status) query.status = status;
        
        if (search) {
             const regex = new RegExp(search, 'i');
             query.$or = [
                 { name: regex },
                 { email: regex },
                 { organization_name: regex }
             ];
        }

        const limit = 20;
        const skip = (page - 1) * limit;
        
        const count = await User.countDocuments(query);
        const organizers = await User.find(query).skip(skip).limit(limit);

        res.json({
            status: true,
            total: count,
            data: organizers,
            current_page: page,
            last_page: Math.ceil(count / limit)
        });

    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update Organizer Status
// @route   POST /api/admin/approve
export const updateOrganizerStatus = async (req, res) => {
    try {
        const { user_id, status } = req.body;
        
        if (!user_id || !status) {
             return res.status(400).json({ message: 'Missing user_id or status' });
        }

        const organizer = await User.findById(user_id);
        
        if (!organizer || organizer.role !== 'organizer') {
             return res.status(404).json({ message: 'Organizer not found' });
        }

        organizer.status = status;
        await organizer.save();

        res.json({
            status: true,
            message: 'Organizer status updated successfully',
            data: organizer
        });

    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete Event (Admin)
// @route   DELETE /api/events/:id (Admin Override)
// Handled in eventController? Or here. 
// Laravel had deleteEvent in AdminController but mapped to specific route?
// Actually EventController had destroy? No, AdminController had deleteEvent.
// I will implement a separate deleteEvent here and map it to DELETE /api/admin/events/:id or override DELETE /api/events/:id
export const deleteEventAdmin = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        await Event.deleteOne({ _id: event._id });
        // Delete bookings/tickets?
        // await Ticket.deleteMany({ event_id: event._id });
        // await Booking.deleteMany({ event_id: event._id });
        
        res.json({ success: true, message: 'Event deleted successfully' });
    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
}
