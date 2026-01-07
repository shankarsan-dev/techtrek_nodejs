import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
    event_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    organizer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    type: String,
    price: Number,
    quantity: Number, // Capacity
    description: String,
    sale_start_date: Date,
    sale_end_date: Date,
    is_free: { type: Boolean, default: false },
    sold: { type: Number, default: 0 }
}, {
    timestamps: true
});

const Ticket = mongoose.model('Ticket', ticketSchema);
export default Ticket;
