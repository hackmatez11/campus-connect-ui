const { body, query, param } = require('express-validator');

/**
 * Validation rules for getting users
 */
exports.getUsersValidation = [
  query('role')
    .optional()
    .isIn(['student', 'alumni', 'admin'])
    .withMessage('Invalid role'),
  
  query('verificationStatus')
    .optional()
    .isIn(['not_attempted', 'pending', 'verified', 'gold'])
    .withMessage('Invalid verification status'),
  
  query('department')
    .optional()
    .trim(),
  
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
];

/**
 * Validation rules for approving verification
 */
exports.approveVerificationValidation = [
  param('userId')
    .isMongoId()
    .withMessage('Invalid user ID'),
  
  body('verificationStatus')
    .notEmpty()
    .withMessage('Verification status is required')
    .isIn(['not_attempted', 'pending', 'verified', 'gold'])
    .withMessage('Invalid verification status'),
  
  body('badgeLevel')
    .notEmpty()
    .withMessage('Badge level is required')
    .isIn(['none', 'bronze', 'silver', 'gold'])
    .withMessage('Invalid badge level'),
];

/**
 * Validation rules for adding a question
 */
exports.addQuestionValidation = [
  body('skill')
    .trim()
    .notEmpty()
    .withMessage('Skill is required'),
  
  body('questionText')
    .trim()
    .notEmpty()
    .withMessage('Question text is required')
    .isLength({ max: 1000 })
    .withMessage('Question text cannot exceed 1000 characters'),
  
  body('options')
    .notEmpty()
    .withMessage('Options are required')
    .isArray({ min: 2, max: 6 })
    .withMessage('Must provide between 2 and 6 options'),
  
  body('options.*')
    .trim()
    .notEmpty()
    .withMessage('Option cannot be empty'),
  
  body('correctAnswer')
    .trim()
    .notEmpty()
    .withMessage('Correct answer is required'),
  
  body('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard'])
    .withMessage('Difficulty must be easy, medium, or hard'),
];

/**
 * Validation rules for updating a question
 */
exports.updateQuestionValidation = [
  param('questionId')
    .isMongoId()
    .withMessage('Invalid question ID'),
  
  body('skill')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Skill cannot be empty'),
  
  body('questionText')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Question text cannot be empty')
    .isLength({ max: 1000 })
    .withMessage('Question text cannot exceed 1000 characters'),
  
  body('options')
    .optional()
    .isArray({ min: 2, max: 6 })
    .withMessage('Must provide between 2 and 6 options'),
  
  body('options.*')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Option cannot be empty'),
  
  body('correctAnswer')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Correct answer cannot be empty'),
  
  body('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard'])
    .withMessage('Difficulty must be easy, medium, or hard'),
  
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
];

/**
 * Validation rules for deleting a question
 */
exports.deleteQuestionValidation = [
  param('questionId')
    .isMongoId()
    .withMessage('Invalid question ID'),
];

/**
 * Validation rules for getting questions
 */
exports.getQuestionsValidation = [
  query('skill')
    .optional()
    .trim(),
  
  query('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard'])
    .withMessage('Invalid difficulty'),
  
  query('isActive')
    .optional()
    .isIn(['true', 'false'])
    .withMessage('isActive must be true or false'),
  
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
];
