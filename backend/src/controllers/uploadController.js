const { cloudinaryService, studentService } = require('../services');
const { asyncHandler, ApiResponse, ErrorResponse } = require('../utils');
const { User } = require('../models');

/**
 * @desc    Upload profile image
 * @route   POST /api/upload/profile-image
 * @access  Private
 */
exports.uploadProfileImage = asyncHandler(async (req, res, next) => {
  if (!req.files || !req.files.profileImage) {
    return next(new ErrorResponse('Please upload a profile image', 400));
  }

  const file = req.files.profileImage;

  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!cloudinaryService.validateFileType(file.mimetype, allowedTypes)) {
    return next(new ErrorResponse('Please upload a valid image file (JPEG, PNG, WEBP)', 400));
  }

  // Validate file size (5MB)
  const maxSize = 5 * 1024 * 1024;
  if (!cloudinaryService.validateFileSize(file.size, maxSize)) {
    return next(new ErrorResponse('Image size must be less than 5MB', 400));
  }

  // Convert to base64
  const base64Image = cloudinaryService.fileToBase64(file.data, file.mimetype);

  // Delete old image if exists
  const user = await User.findById(req.user._id);
  if (user.profileImage) {
    const oldPublicId = cloudinaryService.extractPublicId(user.profileImage);
    if (oldPublicId) {
      await cloudinaryService.deleteFromCloudinary(oldPublicId, 'image');
    }
  }

  // Upload to Cloudinary
  const result = await cloudinaryService.uploadToCloudinary(
    base64Image,
    'campusconnect/profile-images',
    'image'
  );

  // Update user profile
  user.profileImage = result.secure_url;
  await user.save();

  ApiResponse.success(res, 200, 'Profile image uploaded successfully', {
    profileImage: result.secure_url,
  });
});

/**
 * @desc    Upload resume
 * @route   POST /api/upload/resume
 * @access  Private (Student)
 */
exports.uploadResume = asyncHandler(async (req, res, next) => {
  if (!req.files || !req.files.resume) {
    return next(new ErrorResponse('Please upload a resume file', 400));
  }

  const file = req.files.resume;

  // Validate file type (PDF only)
  const allowedTypes = ['application/pdf'];
  if (!cloudinaryService.validateFileType(file.mimetype, allowedTypes)) {
    return next(new ErrorResponse('Please upload a PDF file', 400));
  }

  // Validate file size (10MB)
  const maxSize = 10 * 1024 * 1024;
  if (!cloudinaryService.validateFileSize(file.size, maxSize)) {
    return next(new ErrorResponse('Resume size must be less than 10MB', 400));
  }

  // Convert to base64
  const base64File = cloudinaryService.fileToBase64(file.data, file.mimetype);

  // Delete old resume if exists
  const user = await User.findById(req.user._id);
  if (user.resumeUrl) {
    const oldPublicId = cloudinaryService.extractPublicId(user.resumeUrl);
    if (oldPublicId) {
      await cloudinaryService.deleteFromCloudinary(oldPublicId, 'raw');
    }
  }

  // Upload to Cloudinary
  const result = await cloudinaryService.uploadToCloudinary(
    base64File,
    'campusconnect/resumes',
    'raw'
  );

  // Update user profile
  user.resumeUrl = result.secure_url;
  await user.save();

  ApiResponse.success(res, 200, 'Resume uploaded successfully', {
    resumeUrl: result.secure_url,
  });
});

/**
 * @desc    Upload project image
 * @route   POST /api/upload/project-image
 * @access  Private (Student)
 */
exports.uploadProjectImage = asyncHandler(async (req, res, next) => {
  if (!req.files || !req.files.projectImage) {
    return next(new ErrorResponse('Please upload a project image', 400));
  }

  const file = req.files.projectImage;

  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!cloudinaryService.validateFileType(file.mimetype, allowedTypes)) {
    return next(new ErrorResponse('Please upload a valid image file (JPEG, PNG, WEBP)', 400));
  }

  // Validate file size (5MB)
  const maxSize = 5 * 1024 * 1024;
  if (!cloudinaryService.validateFileSize(file.size, maxSize)) {
    return next(new ErrorResponse('Image size must be less than 5MB', 400));
  }

  // Convert to base64
  const base64Image = cloudinaryService.fileToBase64(file.data, file.mimetype);

  // Upload to Cloudinary
  const result = await cloudinaryService.uploadToCloudinary(
    base64Image,
    'campusconnect/projects',
    'image'
  );

  ApiResponse.success(res, 200, 'Project image uploaded successfully', {
    projectImage: result.secure_url,
  });
});
