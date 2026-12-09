const multer = require('multer');

// Memory storage for direct streaming to Cloudinary or disk fallback
const storage = multer.memoryStorage();

// File filter: accept images and PDF documents (for publications)
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/svg+xml',
    'application/pdf',
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error('Invalid file format. Only JPEG, PNG, WEBP, AVIF, SVG, and PDF files are allowed.'),
      false
    );
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024, // 15MB maximum file size
  },
  fileFilter,
});

module.exports = upload;
