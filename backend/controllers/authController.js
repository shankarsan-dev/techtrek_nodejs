import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new user
// @route   POST /api/register
// @access  Public
export const register = async (req, res) => {
    try {
        const { name, email, phone, country, city, password, role, organizationName, terms } = req.body;

        // Simple validation
        if (!name || !email || !password || !role || !terms) {
            return res.status(400).json({ message: 'Please fill all required fields' });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Handle File Upload (KYC)
        let kycPath = null;
        if (req.file && role === 'organizer') {
            kycPath = req.file.path;
        } else if (role === 'organizer' && !req.file) {
             return res.status(400).json({ message: 'KYC Document is required for organizers' });
        }

        const user = await User.create({
            name,
            email,
            phone,
            country,
            city,
            password, // Hashing handled in model pre-save
            role,
            organization_name: role === 'organizer' ? organizationName : undefined,
            kyc_document_path: kycPath,
            status: role === 'organizer' ? 'pending' : 'verified',
            profile_picture: null
        });

        if (user) {
            res.status(201).json({
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    organization_name: user.organization_name,
                    status: user.status,
                     // Just return relative path for now, frontend will prepend URL if needed
                    kyc_document_url: user.kyc_document_path
                },
                token: generateToken(user._id),
                message: 'Registration successful'
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/login
// @access  Public
export const login = async (req, res) => {
    try {
        const { email, password, organizationName } = req.body;

        const user = await User.findOne({ email });

        if (user && (await user.comparePassword(password))) {
            
            if (user.role === 'organizer') {
                if (organizationName && user.organization_name !== organizationName) {
                    return res.status(403).json({ message: 'Organization name mismatch' });
                }
            }

            res.json({
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    organization_name: user.organization_name,
                     status: user.status,
                     profile_picture: user.profile_picture
                },
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
         console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get current user profile
// @route   GET /api/user/profile (mapped to /api/me or /api/user/profile in laravel routes)
// @access  Private
export const getMe = async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    res.status(200).json({ user });
};

// @desc    Logout
// @route   POST /api/logout
// @access  Private (JWT is stateless, but we can simulate success)
export const logout = (req, res) => {
    res.status(200).json({ message: 'Successfully logged out' });
};
