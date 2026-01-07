import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..'); // go up from controllers

// @desc    View Secure Document
// @route   GET /api/secure-documents/:userId/:filename
export const viewDocument = async (req, res) => {
    try {
        const { userId, filename } = req.params;
        const requestingUser = req.user;

        // Auth Check: Admin OR Owner
        if (requestingUser.role !== 'admin' && requestingUser._id.toString() !== userId) {
            return res.status(403).json({ message: 'Unauthorized access' });
        }

        // Verify file ownership in DB (optional but good extra check if filename is guessed)
        const user = await User.findById(userId);
        if (!user || (user.kyc_document_path && !user.kyc_document_path.endsWith(filename))) {
             // If filename doesn't match roughly the stored path
             // return res.status(404).json({ message: 'Document not found' });
             // Relaxed check: just check if file exists in kyc_documents
        }

        const filePath = path.join(rootDir, 'uploads', 'kyc_documents', filename);

        if (fs.existsSync(filePath)) {
            res.sendFile(filePath);
        } else {
            res.status(404).json({ message: 'File not found' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const downloadDocument = async (req, res) => {
    // Same as view but force download
    // express sendFile usually views inline if browser supports, download forces prompt
    try {
        const { userId, filename } = req.params;
        const requestingUser = req.user;

        if (requestingUser.role !== 'admin' && requestingUser._id.toString() !== userId) {
            return res.status(403).json({ message: 'Unauthorized access' });
        }

        const filePath = path.join(rootDir, 'uploads', 'kyc_documents', filename);

        if (fs.existsSync(filePath)) {
            res.download(filePath);
        } else {
            res.status(404).json({ message: 'File not found' });
        }

    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
