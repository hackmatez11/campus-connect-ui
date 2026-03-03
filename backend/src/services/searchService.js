const { User } = require('../models');

/**
 * Search students with advanced filters
 * @param {Object} filters - Search filters
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @param {String} sortBy - Sort criteria
 * @returns {Object} Search results with pagination
 */
exports.searchStudents = async (filters = {}, page = 1, limit = 10, sortBy = 'latest') => {
  const skip = (page - 1) * limit;

  // Build query
  const query = {
    role: 'student',
  };

  // Filter by verification status
  if (filters.verifiedOnly) {
    query.verificationStatus = { $in: ['verified', 'gold'] };
  }

  // Filter by gold badge
  if (filters.goldBadge) {
    query.verificationStatus = 'gold';
    query.badgeLevel = 'gold';
  }

  // Filter by department
  if (filters.department) {
    query.department = filters.department;
  }

  // Filter by graduation year
  if (filters.graduationYear) {
    query.graduationYear = parseInt(filters.graduationYear);
  }

  // Filter by skill
  if (filters.skill) {
    query.skills = { $in: [filters.skill] };
  }

  // Text search on name and skills
  if (filters.searchText) {
    query.$text = { $search: filters.searchText };
  }

  // Build sort criteria
  let sort = {};
  
  switch (sortBy) {
    case 'goldFirst':
      sort = { badgeLevel: -1, verificationStatus: -1, createdAt: -1 };
      break;
    case 'mostReferrals':
      // This will be handled via aggregation
      break;
    case 'latest':
    default:
      sort = { createdAt: -1 };
      break;
  }

  let students;
  let total;

  if (sortBy === 'mostReferrals') {
    // Use aggregation for sorting by referrals count
    const pipeline = [
      { $match: query },
      {
        $addFields: {
          referralsCount: { $size: '$referralsReceived' },
        },
      },
      { $sort: { referralsCount: -1, createdAt: -1 } },
      { $skip: skip },
      { $limit: limit },
      {
        $lookup: {
          from: 'projects',
          localField: 'projects',
          foreignField: '_id',
          as: 'projects',
        },
      },
    ];

    students = await User.aggregate(pipeline);
    total = await User.countDocuments(query);
  } else {
    // Standard query with sort
    students = await User.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .populate({
        path: 'projects',
        select: 'title description githubLink demoLink projectImage createdAt',
      })
      .select('-password');

    total = await User.countDocuments(query);
  }

  const pages = Math.ceil(total / limit);

  return {
    students,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
};

/**
 * Get student profile by ID
 * @param {String} studentId - Student user ID
 * @returns {Object} Student profile
 */
exports.getStudentProfile = async (studentId) => {
  const student = await User.findOne({
    _id: studentId,
    role: 'student',
  })
    .populate({
      path: 'projects',
      select: 'title description githubLink demoLink projectImage createdAt',
    })
    .select('-password');

  if (!student) {
    throw new Error('Student not found');
  }

  return student;
};

/**
 * Get all unique departments
 * @returns {Array} List of departments
 */
exports.getAllDepartments = async () => {
  const departments = await User.distinct('department');
  return departments.sort();
};

/**
 * Get all unique skills
 * @returns {Array} List of skills
 */
exports.getAllSkills = async () => {
  const skills = await User.distinct('skills');
  return skills.sort();
};
