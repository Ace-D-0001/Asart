const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');

const isCloudinaryConfigured = () => {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET &&
      process.env.CLOUDINARY_CLOUD_NAME.trim() !== ''
  );
};

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  console.log('[Cloudinary] Configured with account:', process.env.CLOUDINARY_CLOUD_NAME);
} else {
  console.log('[Cloudinary] Keys not provided in .env; local static upload fallback active.');
}

/**
 * Upload buffer to Cloudinary or fallback to local disk
 */
const uploadImageBuffer = async (fileBuffer, options = {}) => {
  const folder = options.folder ? `asadullah/${options.folder}` : 'asadullah/uploads';

  if (isCloudinaryConfigured()) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'auto',
          quality: 'auto',
          fetch_format: 'auto',
        },
        (error, result) => {
          if (error) return reject(error);
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
          });
        }
      );
      uploadStream.end(fileBuffer);
    });
  }

  // Fallback: save to server local uploads folder
  const uploadsDir = path.join(__dirname, '..', 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const filename = `img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.webp`;
  const filePath = path.join(uploadsDir, filename);
  fs.writeFileSync(filePath, fileBuffer);

  const localUrl = `/uploads/${filename}`;
  return {
    url: localUrl,
    publicId: `local_${filename}`,
    width: 1200,
    height: 800,
    format: 'webp',
  };
};

/**
 * Delete image by publicId
 */
const deleteImage = async (publicId) => {
  if (isCloudinaryConfigured() && publicId && !publicId.startsWith('local_')) {
    return cloudinary.uploader.destroy(publicId);
  }
  if (publicId && publicId.startsWith('local_')) {
    const filename = publicId.replace('local_', '');
    const filePath = path.join(__dirname, '..', 'uploads', filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
  return { result: 'ok' };
};

module.exports = {
  uploadImageBuffer,
  deleteImage,
  isCloudinaryConfigured,
};
