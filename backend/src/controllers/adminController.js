const { adminService } = require('../services');
const { asyncHandler, ApiResponse } = require('../utils');

/**
 * @desc    Get all users with filters
 * @route   GET /api/admin/users
 * @access  Private (Admin)
 */
exports.getUsers = asyncHandler(async (req, res) => {
  const filters = {
    role: req.query.role,
    verificationStatus: req.query.verificationStatus,
    department: req.query.department,
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const result = await adminService.getAllUsers(filters, page, limit);

  ApiResponse.paginated(
    res,
    200,
    'Users retrieved successfully',
    result.users,
    result.pagination
  );
});

/**
 * @desc    Get verification attempts
 * @route   GET /api/admin/verification-attempts
 * @access  Private (Admin)
 */
exports.getVerificationAttempts = asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status,
    badgeAwarded: req.query.badgeAwarded,
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const result = await adminService.getVerificationAttempts(filters, page, limit);

  ApiResponse.paginated(
    res,
    200,
    'Verification attempts retrieved successfully',
    result.assessments,
    result.pagination
  );
});

/**
 * @desc    Approve or update user verification
 * @route   PUT /api/admin/approve-verification/:userId
 * @access  Private (Admin)
 */
exports.approveVerification = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { verificationStatus, badgeLevel } = req.body;

  const user = await adminService.approveVerification(userId, verificationStatus, badgeLevel);

  ApiResponse.success(res, 200, 'User verification updated successfully', { user });
});

/**
 * @desc    Add a new question
 * @route   POST /api/admin/add-question
 * @access  Private (Admin)
 */
exports.addQuestion = asyncHandler(async (req, res) => {
  const question = await adminService.addQuestion(req.user._id, req.body);

  ApiResponse.success(res, 201, 'Question added successfully', { question });
});

/**
 * @desc    Update a question
 * @route   PUT /api/admin/update-question/:questionId
 * @access  Private (Admin)
 */
exports.updateQuestion = asyncHandler(async (req, res) => {
  const { questionId } = req.params;
  
  const question = await adminService.updateQuestion(questionId, req.body);

  ApiResponse.success(res, 200, 'Question updated successfully', { question });
});

/**
 * @desc    Delete a question
 * @route   DELETE /api/admin/delete-question/:questionId
 * @access  Private (Admin)
 */
exports.deleteQuestion = asyncHandler(async (req, res) => {
  const { questionId } = req.params;
  
  const result = await adminService.deleteQuestion(questionId);

  ApiResponse.success(res, 200, result.message, null);
});

/**
 * @desc    Get all questions with filters
 * @route   GET /api/admin/questions
 * @access  Private (Admin)
 */
exports.getQuestions = asyncHandler(async (req, res) => {
  const filters = {
    skill: req.query.skill,
    difficulty: req.query.difficulty,
    isActive: req.query.isActive,
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  const result = await adminService.getQuestions(filters, page, limit);

  ApiResponse.paginated(
    res,
    200,
    'Questions retrieved successfully',
    result.questions,
    result.pagination
  );
});

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/admin/dashboard-stats
 * @access  Private (Admin)
 */
exports.getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await adminService.getDashboardStats();

  ApiResponse.success(res, 200, 'Dashboard statistics retrieved successfully', { stats });
});
