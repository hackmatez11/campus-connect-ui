const { body, param } = require('express-validator');

/**
 * Validation rules for updating student profile
 */
exports.updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  
  body('department')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Department cannot be empty'),
  
  body('graduationYear')
    .optional()
    .isInt({ min: 1900, max: 2100 })
    .withMessage('Invalid graduation year'),
  
  body('skills')
    .optional()
    .isArray({ max: 20 })
    .withMessage('Skills must be an array with maximum 20 items'),
  
  body('skills.*')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Skill cannot be empty'),
];

/**
 * Validation rules for adding a project
 */
exports.addProjectValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Project title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Project description is required')
    .isLength({ max: 2000 })
    .withMessage('Description cannot exceed 2000 characters'),
  
  body('githubLink')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid GitHub URL'),
  
  body('demoLink')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid demo URL'),
  
  body('projectImage')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid image URL'),
];

/**
 * Validation rules for taking assessment
 */
exports.takeAssessmentValidation = [
  body('skills')
    .notEmpty()
    .withMessage('Skills are required')
    .isArray({ min: 1, max: 5 })
    .withMessage('Please select 1 to 5 skills'),
  
  body('skills.*')
    .trim()
    .notEmpty()
    .withMessage('Skill cannot be empty'),
  
  body('answers')
    .notEmpty()
    .withMessage('Answers are required')
    .isArray()
    .withMessage('Answers must be an array'),
  
  body('answers.*')
    .trim()
    .notEmpty()
    .withMessage('Answer cannot be empty'),
];

/**
 * Validation rules for project ID parameter
 */
exports.projectIdValidation = [
  param('projectId')
    .isMongoId()
    .withMessage('Invalid project ID'),
];
