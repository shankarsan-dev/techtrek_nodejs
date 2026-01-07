import express from 'express';
import { downloadDocument, viewDocument } from '../controllers/documentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:userId/:filename', protect, viewDocument);
router.get('/:userId/:filename/download', protect, downloadDocument);

export default router;
