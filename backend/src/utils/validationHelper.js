const { validationResult } = require('express-validator');
const ApiResponse = require('./ApiResponse');

/**
 * Middleware to handle validation errors
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const extractedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
    }));

    return ApiResponse.error(
      res,
      400,
      'Validation failed',
      extractedErrors
    );
  }

  next();
};

module.exports = {
  handleValidationErrors,
};
