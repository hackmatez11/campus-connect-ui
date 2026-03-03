const { body, query, param } = require('express-validator');

/**
 * Validation rules for searching students
 */
exports.searchStudentsValidation = [
  query('verifiedOnly')
    .optional()
    .isBoolean()
    .withMessage('verifiedOnly must be a boolean'),
  
  query('goldBadge')
    .optional()
    .isBoolean()
    .withMessage('goldBadge must be a boolean'),
  
  query('department')
    .optional()
    .trim(),
  
  query('graduationYear')
    .optional()
    .isInt({ min: 1900, max: 2100 })
    .withMessage('Invalid graduation year'),
  
  query('skill')
    .optional()
    .trim(),
  
  query('searchText')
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
  
  query('sortBy')
    .optional()
    .isIn(['latest', 'goldFirst', 'mostReferrals'])
    .withMessage('Invalid sort option'),
];

/**
 * Validation rules for sending referral
 */
exports.sendReferralValidation = [
  body('toUserId')
    .notEmpty()
    .withMessage('Student ID is required')
    .isMongoId()
    .withMessage('Invalid student ID'),
  
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Referral message is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters'),
];

/**
 * Validation rules for getting referrals
 */
exports.getReferralsValidation = [
  query('status')
    .optional()
    .isIn(['pending', 'accepted', 'rejected'])
    .withMessage('Invalid status'),
  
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
 * Validation rules for updating referral status
 */
exports.updateReferralStatusValidation = [
  param('referralId')
    .isMongoId()
    .withMessage('Invalid referral ID'),
  
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['accepted', 'rejected'])
    .withMessage('Status must be accepted or rejected'),
];
