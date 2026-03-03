const { alumniService, searchService } = require('../services');
const { asyncHandler, ApiResponse } = require('../utils');

/**
 * @desc    Search students with filters
 * @route   GET /api/alumni/search
 * @access  Private (Alumni)
 */
exports.searchStudents = asyncHandler(async (req, res) => {
  const filters = {
    verifiedOnly: req.query.verifiedOnly === 'true',
    goldBadge: req.query.goldBadge === 'true',
    department: req.query.department,
    graduationYear: req.query.graduationYear,
    skill: req.query.skill,
    searchText: req.query.searchText,
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const sortBy = req.query.sortBy || 'latest';

  const result = await searchService.searchStudents(filters, page, limit, sortBy);

  ApiResponse.paginated(
    res,
    200,
    'Students retrieved successfully',
    result.students,
    result.pagination
  );
});

/**
 * @desc    Send referral to a student
 * @route   POST /api/alumni/send-referral
 * @access  Private (Alumni)
 */
exports.sendReferral = asyncHandler(async (req, res) => {
  const { toUserId, message } = req.body;
  
  const referral = await alumniService.sendReferral(req.user._id, toUserId, message);

  ApiResponse.success(res, 201, 'Referral sent successfully', { referral });
});

/**
 * @desc    Get referrals sent by alumni
 * @route   GET /api/alumni/referrals
 * @access  Private (Alumni)
 */
exports.getReferrals = asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status,
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const result = await alumniService.getReferralsSent(req.user._id, filters, page, limit);

  ApiResponse.paginated(
    res,
    200,
    'Referrals retrieved successfully',
    result.referrals,
    result.pagination
  );
});

/**
 * @desc    Get student profile details
 * @route   GET /api/alumni/students/:studentId
 * @access  Private (Alumni)
 */
exports.getStudentProfile = asyncHandler(async (req, res) => {
  const { studentId } = req.params;
  
  const student = await searchService.getStudentProfile(studentId);

  ApiResponse.success(res, 200, 'Student profile retrieved successfully', { student });
});

/**
 * @desc    Get all departments
 * @route   GET /api/alumni/departments
 * @access  Private (Alumni)
 */
exports.getDepartments = asyncHandler(async (req, res) => {
  const departments = await searchService.getAllDepartments();

  ApiResponse.success(res, 200, 'Departments retrieved successfully', { departments });
});

/**
 * @desc    Get all skills
 * @route   GET /api/alumni/skills
 * @access  Private (Alumni)
 */
exports.getSkills = asyncHandler(async (req, res) => {
  const skills = await searchService.getAllSkills();

  ApiResponse.success(res, 200, 'Skills retrieved successfully', { skills });
});
