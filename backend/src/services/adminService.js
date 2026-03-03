const { User, Assessment, Question } = require('../models');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Get all users with filters
 * @param {Object} filters - Filter options
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Users with pagination
 */
exports.getAllUsers = async (filters = {}, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const query = {};

  // Filter by role
  if (filters.role) {
    query.role = filters.role;
  }

  // Filter by verification status
  if (filters.verificationStatus) {
    query.verificationStatus = filters.verificationStatus;
  }

  // Filter by department
  if (filters.department) {
    query.department = filters.department;
  }

  const users = await User.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('-password');

  const total = await User.countDocuments(query);
  const pages = Math.ceil(total / limit);

  return {
    users,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
};

/**
 * Get verification attempts (assessments)
 * @param {Object} filters - Filter options
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Assessments with pagination
 */
exports.getVerificationAttempts = async (filters = {}, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const query = {};

  // Filter by status
  if (filters.status) {
    query.status = filters.status;
  }

  // Filter by badge
  if (filters.badgeAwarded) {
    query.badgeAwarded = filters.badgeAwarded;
  }

  const assessments = await Assessment.find(query)
    .sort({ attemptedAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate({
      path: 'userId',
      select: 'name email department graduationYear verificationStatus badgeLevel',
    })
    .select('-questions'); // Exclude detailed questions

  const total = await Assessment.countDocuments(query);
  const pages = Math.ceil(total / limit);

  return {
    assessments,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
};

/**
 * Approve or update user verification manually
 * @param {String} userId - User ID
 * @param {String} verificationStatus - New verification status
 * @param {String} badgeLevel - Badge level to assign
 * @returns {Object} Updated user
 */
exports.approveVerification = async (userId, verificationStatus, badgeLevel) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  if (user.role !== 'student') {
    throw new ErrorResponse('Only students can be verified', 400);
  }

  user.verificationStatus = verificationStatus;
  user.badgeLevel = badgeLevel;
  await user.save();

  return user;
};

/**
 * Add new question to question bank
 * @param {String} adminId - Admin user ID
 * @param {Object} questionData - Question data
 * @returns {Object} Created question
 */
exports.addQuestion = async (adminId, questionData) => {
  const question = await Question.create({
    ...questionData,
    createdBy: adminId,
  });

  return question;
};

/**
 * Update question
 * @param {String} questionId - Question ID
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated question
 */
exports.updateQuestion = async (questionId, updateData) => {
  const question = await Question.findById(questionId);

  if (!question) {
    throw new ErrorResponse('Question not found', 404);
  }

  const allowedFields = [
    'skill',
    'questionText',
    'options',
    'correctAnswer',
    'difficulty',
    'isActive',
  ];

  Object.keys(updateData).forEach((key) => {
    if (allowedFields.includes(key)) {
      question[key] = updateData[key];
    }
  });

  await question.save();
  return question;
};

/**
 * Delete question
 * @param {String} questionId - Question ID
 * @returns {Object} Success message
 */
exports.deleteQuestion = async (questionId) => {
  const question = await Question.findById(questionId);

  if (!question) {
    throw new ErrorResponse('Question not found', 404);
  }

  await question.deleteOne();
  return { message: 'Question deleted successfully' };
};

/**
 * Get all questions with filters
 * @param {Object} filters - Filter options
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Questions with pagination
 */
exports.getQuestions = async (filters = {}, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const query = {};

  // Filter by skill
  if (filters.skill) {
    query.skill = filters.skill.toLowerCase();
  }

  // Filter by difficulty
  if (filters.difficulty) {
    query.difficulty = filters.difficulty;
  }

  // Filter by active status
  if (filters.isActive !== undefined) {
    query.isActive = filters.isActive === 'true';
  }

  const questions = await Question.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate({
      path: 'createdBy',
      select: 'name email',
    });

  const total = await Question.countDocuments(query);
  const pages = Math.ceil(total / limit);

  return {
    questions,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
};

/**
 * Get dashboard statistics
 * @returns {Object} Dashboard stats
 */
exports.getDashboardStats = async () => {
  const totalUsers = await User.countDocuments();
  const totalStudents = await User.countDocuments({ role: 'student' });
  const totalAlumni = await User.countDocuments({ role: 'alumni' });
  const verifiedStudents = await User.countDocuments({
    role: 'student',
    verificationStatus: { $in: ['verified', 'gold'] },
  });
  const goldBadgeStudents = await User.countDocuments({
    role: 'student',
    badgeLevel: 'gold',
  });
  const totalAssessments = await Assessment.countDocuments();
  const totalQuestions = await Question.countDocuments();

  return {
    totalUsers,
    totalStudents,
    totalAlumni,
    verifiedStudents,
    goldBadgeStudents,
    totalAssessments,
    totalQuestions,
    verificationRate: totalStudents > 0 ? ((verifiedStudents / totalStudents) * 100).toFixed(2) : 0,
  };
};
