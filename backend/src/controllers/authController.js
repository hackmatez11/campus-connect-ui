const { authService } = require('../services');
const { asyncHandler, ApiResponse } = require('../utils');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
exports.register = asyncHandler(async (req, res) => {
  const { user, token } = await authService.registerUser(req.body);

  ApiResponse.success(res, 201, 'User registered successfully', {
    user,
    token,
  });
});

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  const { user, token } = await authService.loginUser(email, password);

  ApiResponse.success(res, 200, 'Login successful', {
    user,
    token,
  });
});

/**
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Private
 */
exports.getMe = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user._id);

  ApiResponse.success(res, 200, 'User retrieved successfully', { user });
});

/**
 * @desc    Logout user
 * @route   POST /api/auth/logout
 * @access  Private
 */
exports.logout = asyncHandler(async (req, res) => {
  // Token invalidation would be handled on client side
  // Or you can implement token blacklisting here if needed
  
  ApiResponse.success(res, 200, 'Logout successful', null);
});
