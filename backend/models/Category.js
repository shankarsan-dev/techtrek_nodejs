import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    _id: { type: String, required: true }, // Slug
    name: { type: String, required: true }
}, {
    timestamps: false
});

const Category = mongoose.model('Category', categorySchema);
export default Category;
