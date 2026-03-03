const express = require('express');
const { adminController } = require('../controllers');
const { protect, authorize } = require('../middlewares');
const {
  getUsersValidation,
  approveVerificationValidation,
  addQuestionValidation,
  updateQuestionValidation,
  deleteQuestionValidation,
  getQuestionsValidation,
} = require('../validations');
const { handleValidationErrors } = require('../utils');

const router = express.Router();

// All routes are protected and for admin only
router.use(protect);
router.use(authorize('admin'));

/**
 * @route   GET /api/admin/users
 * @desc    Get all users with filters
 * @access  Private (Admin)
 */
router.get(
  '/users',
  getUsersValidation,
  handleValidationErrors,
  adminController.getUsers
);

/**
 * @route   GET /api/admin/verification-attempts
 * @desc    Get verification attempts
 * @access  Private (Admin)
 */
router.get('/verification-attempts', adminController.getVerificationAttempts);

/**
 * @route   PUT /api/admin/approve-verification/:userId
 * @desc    Approve or update user verification
 * @access  Private (Admin)
 */
router.put(
  '/approve-verification/:userId',
  approveVerificationValidation,
  handleValidationErrors,
  adminController.approveVerification
);

/**
 * @route   POST /api/admin/add-question
 * @desc    Add a new question
 * @access  Private (Admin)
 */
router.post(
  '/add-question',
  addQuestionValidation,
  handleValidationErrors,
  adminController.addQuestion
);

/**
 * @route   PUT /api/admin/update-question/:questionId
 * @desc    Update a question
 * @access  Private (Admin)
 */
router.put(
  '/update-question/:questionId',
  updateQuestionValidation,
  handleValidationErrors,
  adminController.updateQuestion
);

/**
 * @route   DELETE /api/admin/delete-question/:questionId
 * @desc    Delete a question
 * @access  Private (Admin)
 */
router.delete(
  '/delete-question/:questionId',
  deleteQuestionValidation,
  handleValidationErrors,
  adminController.deleteQuestion
);

/**
 * @route   GET /api/admin/questions
 * @desc    Get all questions with filters
 * @access  Private (Admin)
 */
router.get(
  '/questions',
  getQuestionsValidation,
  handleValidationErrors,
  adminController.getQuestions
);

/**
 * @route   GET /api/admin/dashboard-stats
 * @desc    Get dashboard statistics
 * @access  Private (Admin)
 */
router.get('/dashboard-stats', adminController.getDashboardStats);

module.exports = router;
