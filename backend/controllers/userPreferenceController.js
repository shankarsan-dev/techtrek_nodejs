import UserPreference from '../models/UserPreference.js';

// @desc    Update Preferences Manually
// @route   POST /api/user/preferences
export const updatePreferences = async (req, res) => {
    try {
        const userId = req.user._id;
        const { event_id, tags = [], interaction_type = 'view' } = req.body;
        const scoreIncrement = interaction_type === 'registration' ? 5 : 1;

        if (tags.length > 0) {
             await UserPreference.incrementTags(userId, tags, interaction_type, scoreIncrement);
        }

        res.json({ success: true, message: 'User preferences updated' });
    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get Preferences
// @route   GET /api/user/preferences
export const getUserPreferences = async (req, res) => {
    try {
        const preferences = await UserPreference.find({ user_id: req.user._id });
        res.json(preferences);
    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};
