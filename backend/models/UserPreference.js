import mongoose from 'mongoose';

const userPreferenceSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    interaction_type: { type: String, required: true }, // 'view', 'booking'
    tag_scores: { type: Map, of: Number, default: {} } // Dynamic tag scores
}, {
    timestamps: true
});

// Method to increment tags with decay (business logic will likely move to controller/service, but schema supports it)
userPreferenceSchema.statics.incrementTags = async function(userId, tags, interactionType = 'view', weights = 1, decayRate = 0.98) {
    const pref = await this.findOne({ user_id: userId, interaction_type: interactionType }) || new this({ user_id: userId, interaction_type: interactionType });
    
    // Apply Decay
    if (decayRate < 1.0 && pref.tag_scores) {
        for (let [tag, score] of pref.tag_scores) {
            pref.tag_scores.set(tag, parseFloat((score * decayRate).toFixed(2)));
        }
    }

    // Increment
    const scores = pref.tag_scores || new Map();
    tags.forEach(tag => {
        const increment = (typeof weights === 'object' && weights[tag]) ? weights[tag] : weights;
        const currentScore = scores.get(tag) || 0;
        scores.set(tag, currentScore + increment);
    });
    
    pref.tag_scores = scores;
    return await pref.save();
};

const UserPreference = mongoose.model('UserPreference', userPreferenceSchema);
export default UserPreference;
