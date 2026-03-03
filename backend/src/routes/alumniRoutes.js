const express = require('express');
const { alumniController } = require('../controllers');
const { protect, authorize } = require('../middlewares');
const {
  searchStudentsValidation,
  sendReferralValidation,
  getReferralsValidation,
} = require('../validations');
const { handleValidationErrors } = require('../utils');

const router = express.Router();

// All routes are protected and for alumni only
router.use(protect);
router.use(authorize('alumni'));

/**
 * @route   GET /api/alumni/search
 * @desc    Search students with filters
 * @access  Private (Alumni)
 */
router.get(
  '/search',
  searchStudentsValidation,
  handleValidationErrors,
  alumniController.searchStudents
);

/**
 * @route   POST /api/alumni/send-referral
 * @desc    Send referral to a student
 * @access  Private (Alumni)
 */
router.post(
  '/send-referral',
  sendReferralValidation,
  handleValidationErrors,
  alumniController.sendReferral
);

/**
 * @route   GET /api/alumni/referrals
 * @desc    Get referrals sent by alumni
 * @access  Private (Alumni)
 */
router.get(
  '/referrals',
  getReferralsValidation,
  handleValidationErrors,
  alumniController.getReferrals
);

/**
 * @route   GET /api/alumni/students/:studentId
 * @desc    Get student profile details
 * @access  Private (Alumni)
 */
router.get('/students/:studentId', alumniController.getStudentProfile);

/**
 * @route   GET /api/alumni/departments
 * @desc    Get all departments
 * @access  Private (Alumni)
 */
router.get('/departments', alumniController.getDepartments);

/**
 * @route   GET /api/alumni/skills
 * @desc    Get all skills
 * @access  Private (Alumni)
 */
router.get('/skills', alumniController.getSkills);

module.exports = router;
