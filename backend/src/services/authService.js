const { User } = require('../models');
const { generateToken } = require('../utils');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Object} User and token
 */
exports.registerUser = async (userData) => {
  const { name, email, password, role, department, graduationYear } = userData;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ErrorResponse('User with this email already exists', 400);
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    role,
    department,
    graduationYear,
  });

  // Generate token
  const token = generateToken(user._id, user.role);

  return {
    user,
    token,
  };
};

/**
 * Login user
 * @param {String} email - User email
 * @param {String} password - User password
 * @returns {Object} User and token
 */
exports.loginUser = async (email, password) => {
  // Check if email and password are provided
  if (!email || !password) {
    throw new ErrorResponse('Please provide email and password', 400);
  }

  // Find user with password field
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new ErrorResponse('Invalid credentials', 401);
  }

  // Check if password matches
  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    throw new ErrorResponse('Invalid credentials', 401);
  }

  // Generate token
  const token = generateToken(user._id, user.role);

  // Remove password from response
  user.password = undefined;

  return {
    user,
    token,
  };
};

/**
 * Get current user
 * @param {String} userId - User ID
 * @returns {Object} User
 */
exports.getCurrentUser = async (userId) => {
  const user = await User.findById(userId)
    .populate({
      path: 'projects',
      select: 'title description githubLink demoLink projectImage createdAt',
    })
    .populate({
      path: 'referralsSent',
      select: 'toUser message status createdAt',
      populate: {
        path: 'toUser',
        select: 'name email department graduationYear',
      },
    })
    .populate({
      path: 'referralsReceived',
      select: 'fromUser message status createdAt',
      populate: {
        path: 'fromUser',
        select: 'name email department graduationYear',
      },
    });

  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  return user;
};
