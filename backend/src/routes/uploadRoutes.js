const express = require('express');
const fileUpload = require('express-fileupload');
const { uploadController } = require('../controllers');
const { protect, authorize } = require('../middlewares');

const router = express.Router();

// Configure file upload middleware
router.use(
  fileUpload({
    useTempFiles: false,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
    abortOnLimit: true,
    createParentPath: true,
  })
);

// All routes are protected
router.use(protect);

/**
 * @route   POST /api/upload/profile-image
 * @desc    Upload profile image
 * @access  Private
 */
router.post('/profile-image', uploadController.uploadProfileImage);

/**
 * @route   POST /api/upload/resume
 * @desc    Upload resume
 * @access  Private (Student)
 */
router.post('/resume', authorize('student'), uploadController.uploadResume);

/**
 * @route   POST /api/upload/project-image
 * @desc    Upload project image
 * @access  Private (Student)
 */
router.post('/project-image', authorize('student'), uploadController.uploadProjectImage);

module.exports = router;
