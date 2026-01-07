import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    event_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    ticket_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket' }, // Optional if tickets are separate
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quantity: { type: Number, default: 1 },
    qr_code: String,
    checked_in: { type: Boolean, default: false },
    status: { type: String, default: 'active' }
}, {
    timestamps: true
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
