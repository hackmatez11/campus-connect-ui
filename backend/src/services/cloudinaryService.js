const { cloudinary } = require('../config/cloudinary');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Upload file to Cloudinary
 * @param {String} fileBuffer - Base64 file buffer
 * @param {String} folder - Cloudinary folder name
 * @param {String} resourceType - Resource type (image, raw, video, auto)
 * @returns {Object} Upload result with secure_url
 */
exports.uploadToCloudinary = async (fileBuffer, folder, resourceType = 'auto') => {
  try {
    const result = await cloudinary.uploader.upload(fileBuffer, {
      folder,
      resource_type: resourceType,
      use_filename: true,
      unique_filename: true,
    });

    return {
      secure_url: result.secure_url,
      public_id: result.public_id,
      format: result.format,
      resource_type: result.resource_type,
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new ErrorResponse('File upload failed', 500);
  }
};

/**
 * Delete file from Cloudinary
 * @param {String} publicId - Cloudinary public ID
 * @param {String} resourceType - Resource type (image, raw, video)
 * @returns {Object} Deletion result
 */
exports.deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });

    return result;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    throw new ErrorResponse('File deletion failed', 500);
  }
};

/**
 * Extract public ID from Cloudinary URL
 * @param {String} url - Cloudinary secure URL
 * @returns {String} Public ID
 */
exports.extractPublicId = (url) => {
  if (!url) return null;

  try {
    // Extract public_id from Cloudinary URL
    // Example: https://res.cloudinary.com/cloud_name/image/upload/v1234567890/folder/filename.jpg
    const parts = url.split('/');
    const uploadIndex = parts.indexOf('upload');
    
    if (uploadIndex === -1) return null;
    
    // Get everything after 'upload/vXXXXXXX/' or 'upload/'
    const pathAfterUpload = parts.slice(uploadIndex + 1).join('/');
    
    // Remove version if present (v1234567890/)
    const withoutVersion = pathAfterUpload.replace(/^v\d+\//, '');
    
    // Remove file extension
    const publicId = withoutVersion.replace(/\.[^/.]+$/, '');
    
    return publicId;
  } catch (error) {
    console.error('Error extracting public ID:', error);
    return null;
  }
};

/**
 * Validate file type
 * @param {String} mimetype - File mimetype
 * @param {Array} allowedTypes - Allowed mimetypes
 * @returns {Boolean} Is valid
 */
exports.validateFileType = (mimetype, allowedTypes) => {
  return allowedTypes.includes(mimetype);
};

/**
 * Validate file size
 * @param {Number} size - File size in bytes
 * @param {Number} maxSize - Max size in bytes
 * @returns {Boolean} Is valid
 */
exports.validateFileSize = (size, maxSize) => {
  return size <= maxSize;
};

/**
 * Convert file to base64
 * @param {Buffer} buffer - File buffer
 * @param {String} mimetype - File mimetype
 * @returns {String} Base64 string with data URI
 */
exports.fileToBase64 = (buffer, mimetype) => {
  return `data:${mimetype};base64,${buffer.toString('base64')}`;
};
