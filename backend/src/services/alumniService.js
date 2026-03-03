const { Referral, User } = require('../models');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Send referral to a student
 * @param {String} fromUserId - Alumni user ID
 * @param {String} toUserId - Student user ID
 * @param {String} message - Referral message
 * @returns {Object} Created referral
 */
exports.sendReferral = async (fromUserId, toUserId, message) => {
  // Verify alumni user
  const alumni = await User.findById(fromUserId);
  
  if (!alumni) {
    throw new ErrorResponse('Alumni user not found', 404);
  }

  if (alumni.role !== 'alumni') {
    throw new ErrorResponse('Only alumni can send referrals', 403);
  }

  // Verify student user
  const student = await User.findById(toUserId);
  
  if (!student) {
    throw new ErrorResponse('Student not found', 404);
  }

  if (student.role !== 'student') {
    throw new ErrorResponse('Referrals can only be sent to students', 400);
  }

  // Check if referral already exists
  const existingReferral = await Referral.referralExists(fromUserId, toUserId);
  
  if (existingReferral) {
    throw new ErrorResponse('Referral already sent to this student', 400);
  }

  // Create referral
  const referral = await Referral.create({
    fromUser: fromUserId,
    toUser: toUserId,
    message,
  });

  // Add referral references to both users
  alumni.referralsSent.push(referral._id);
  await alumni.save();

  student.referralsReceived.push(referral._id);
  await student.save();

  // Populate referral data
  await referral.populate([
    {
      path: 'fromUser',
      select: 'name email department graduationYear profileImage',
    },
    {
      path: 'toUser',
      select: 'name email department graduationYear profileImage verificationStatus badgeLevel',
    },
  ]);

  return referral;
};

/**
 * Get referrals sent by alumni
 * @param {String} alumniId - Alumni user ID
 * @param {Object} filters - Filter options
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Referrals with pagination
 */
exports.getReferralsSent = async (alumniId, filters = {}, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const query = {
    fromUser: alumniId,
  };

  // Filter by status
  if (filters.status) {
    query.status = filters.status;
  }

  const referrals = await Referral.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate({
      path: 'toUser',
      select: 'name email department graduationYear profileImage verificationStatus badgeLevel',
    });

  const total = await Referral.countDocuments(query);
  const pages = Math.ceil(total / limit);

  return {
    referrals,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
};

/**
 * Get referrals received by student
 * @param {String} studentId - Student user ID
 * @param {Object} filters - Filter options
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Referrals with pagination
 */
exports.getReferralsReceived = async (studentId, filters = {}, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const query = {
    toUser: studentId,
  };

  // Filter by status
  if (filters.status) {
    query.status = filters.status;
  }

  const referrals = await Referral.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate({
      path: 'fromUser',
      select: 'name email department graduationYear profileImage',
    });

  const total = await Referral.countDocuments(query);
  const pages = Math.ceil(total / limit);

  return {
    referrals,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
};

/**
 * Update referral status (for students)
 * @param {String} referralId - Referral ID
 * @param {String} studentId - Student user ID
 * @param {String} status - New status (accepted/rejected)
 * @returns {Object} Updated referral
 */
exports.updateReferralStatus = async (referralId, studentId, status) => {
  const referral = await Referral.findOne({
    _id: referralId,
    toUser: studentId,
  });

  if (!referral) {
    throw new ErrorResponse('Referral not found', 404);
  }

  if (referral.status !== 'pending') {
    throw new ErrorResponse('Referral has already been responded to', 400);
  }

  referral.status = status;
  await referral.save();

  await referral.populate([
    {
      path: 'fromUser',
      select: 'name email department graduationYear profileImage',
    },
    {
      path: 'toUser',
      select: 'name email department graduationYear profileImage verificationStatus badgeLevel',
    },
  ]);

  return referral;
};
