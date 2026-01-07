import fs from 'fs';
import multer from 'multer';
import path from 'path';

// Helper to ensure directory exists
const ensureDir = (dir) => {
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir, { recursive: true });
    }
}

const storage = multer.diskStorage({
    destination(req, file, cb) {
        let uploadPath = 'uploads/';
        if (file.fieldname === 'kycDocument') {
            uploadPath = 'uploads/kyc_documents/';
        } else if (file.fieldname === 'profile_picture') {
             uploadPath = 'uploads/profile_pictures/';
        } else if (file.fieldname === 'featured_image') {
             uploadPath = 'uploads/events/';
        }
        
        ensureDir(uploadPath);
        cb(null, uploadPath);
    },
    filename(req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    },
});

function checkFileType(file, cb) {
    const filetypes = /jpg|jpeg|png|pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Images and PDFs only!'));
    }
}

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    },
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

export default upload;
