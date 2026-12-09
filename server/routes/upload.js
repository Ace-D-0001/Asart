const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const { uploadImageBuffer, deleteImage } = require('../services/cloudinary');

// @desc    Upload single file to Cloudinary / storage
// @route   POST /api/upload
// @access  Private (Admin)
router.post('/', protect, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded. Please select an image or document file.',
      });
    }

    const folder = req.body.folder || 'general';
    const result = await uploadImageBuffer(req.file.buffer, { folder });

    res.status(200).json({
      success: true,
      data: {
        url: result.url,
        publicId: result.publicId,
        width: result.width,
        height: result.height,
        format: result.format,
        originalName: req.file.originalname,
      },
    });
  } catch (err) {
    next(err);
  }
});

// @desc    Upload multiple files
// @route   POST /api/upload/multiple
// @access  Private (Admin)
router.post('/multiple', protect, upload.array('files', 12), async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded.',
      });
    }

    const folder = req.body.folder || 'projects';
    const uploadPromises = req.files.map((file) =>
      uploadImageBuffer(file.buffer, { folder }).then((result) => ({
        url: result.url,
        publicId: result.publicId,
        width: result.width,
        height: result.height,
        format: result.format,
        originalName: file.originalname,
      }))
    );

    const uploaded = await Promise.all(uploadPromises);

    res.status(200).json({
      success: true,
      count: uploaded.length,
      data: uploaded,
    });
  } catch (err) {
    next(err);
  }
});

// @desc    Delete image from Cloudinary / storage
// @route   DELETE /api/upload/:publicId
// @access  Private (Admin)
router.delete('/:publicId', protect, async (req, res, next) => {
  try {
    const { publicId } = req.params;
    await deleteImage(publicId);

    res.status(200).json({
      success: true,
      message: 'Image removed successfully.',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
