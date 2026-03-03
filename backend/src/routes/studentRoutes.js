const express = require('express');
const { studentController } = require('../controllers');
const { protect, authorize } = require('../middlewares');
const {
  updateProfileValidation,
  addProjectValidation,
  takeAssessmentValidation,
  projectIdValidation,
} = require('../validations');
const { handleValidationErrors } = require('../utils');

const router = express.Router();

// All routes are protected and for students only
router.use(protect);
router.use(authorize('student'));

/**
 * @route   GET /api/students/me
 * @desc    Get student profile
 * @access  Private (Student)
 */
router.get('/me', studentController.getProfile);

/**
 * @route   PUT /api/students/update-profile
 * @desc    Update student profile
 * @access  Private (Student)
 */
router.put(
  '/update-profile',
  updateProfileValidation,
  handleValidationErrors,
  studentController.updateProfile
);

/**
 * @route   POST /api/students/add-project
 * @desc    Add a new project
 * @access  Private (Student)
 */
router.post(
  '/add-project',
  addProjectValidation,
  handleValidationErrors,
  studentController.addProject
);

/**
 * @route   GET /api/students/projects
 * @desc    Get student's projects
 * @access  Private (Student)
 */
router.get('/projects', studentController.getProjects);

/**
 * @route   PUT /api/students/projects/:projectId
 * @desc    Update a project
 * @access  Private (Student)
 */
router.put(
  '/projects/:projectId',
  projectIdValidation,
  addProjectValidation,
  handleValidationErrors,
  studentController.updateProject
);

/**
 * @route   DELETE /api/students/projects/:projectId
 * @desc    Delete a project
 * @access  Private (Student)
 */
router.delete(
  '/projects/:projectId',
  projectIdValidation,
  handleValidationErrors,
  studentController.deleteProject
);

/**
 * @route   POST /api/students/take-assessment
 * @desc    Take assessment
 * @access  Private (Student)
 */
router.post(
  '/take-assessment',
  takeAssessmentValidation,
  handleValidationErrors,
  studentController.takeAssessment
);

/**
 * @route   GET /api/students/assessment-history
 * @desc    Get assessment history
 * @access  Private (Student)
 */
router.get('/assessment-history', studentController.getAssessmentHistory);

/**
 * @route   GET /api/students/assessments/:assessmentId
 * @desc    Get assessment details
 * @access  Private (Student)
 */
router.get('/assessments/:assessmentId', studentController.getAssessmentDetails);

module.exports = router;
