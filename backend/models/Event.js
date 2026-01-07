import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    category_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    start_date: Date,
    end_date: Date,
    start_time: String,
    end_time: String,
    venue_name: String,
    location: String,
    address: String,
    capacity: Number,
    featured_image: String,
    agenda: [String], // Array of strings or objects? Laravel cast says array.
    tags: [String],
    organizer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    speakers: [String], // Array
    longitude: String,
    latitude: String,
    status: String,
    is_free: { type: Boolean, default: false },
    price: Number,
    booked_count: { type: Number, default: 0 },
    event_type: String
}, {
    timestamps: true
});

const Event = mongoose.model('Event', eventSchema);
export default Event;
