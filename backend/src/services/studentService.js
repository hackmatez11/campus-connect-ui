const { User, Project } = require('../models');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Update student profile
 * @param {String} userId - Student user ID
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated user
 */
exports.updateProfile = async (userId, updateData) => {
  const allowedFields = [
    'name',
    'department',
    'graduationYear',
    'skills',
    'profileImage',
    'resumeUrl',
  ];

  // Filter only allowed fields
  const filteredData = {};
  Object.keys(updateData).forEach((key) => {
    if (allowedFields.includes(key)) {
      filteredData[key] = updateData[key];
    }
  });

  const user = await User.findByIdAndUpdate(userId, filteredData, {
    new: true,
    runValidators: true,
  }).populate('projects');

  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  return user;
};

/**
 * Add project for student
 * @param {String} userId - Student user ID
 * @param {Object} projectData - Project data
 * @returns {Object} Created project
 */
exports.addProject = async (userId, projectData) => {
  // Verify user is a student
  const user = await User.findById(userId);
  
  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  if (user.role !== 'student') {
    throw new ErrorResponse('Only students can add projects', 403);
  }

  // Create project
  const project = await Project.create({
    userId,
    ...projectData,
  });

  // Add project reference to user
  user.projects.push(project._id);
  await user.save();

  return project;
};

/**
 * Get student's projects
 * @param {String} userId - Student user ID
 * @returns {Array} List of projects
 */
exports.getProjects = async (userId) => {
  const projects = await Project.find({ userId }).sort({ createdAt: -1 });
  return projects;
};

/**
 * Update project
 * @param {String} projectId - Project ID
 * @param {String} userId - Student user ID
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated project
 */
exports.updateProject = async (projectId, userId, updateData) => {
  const project = await Project.findOne({
    _id: projectId,
    userId,
  });

  if (!project) {
    throw new ErrorResponse('Project not found or unauthorized', 404);
  }

  const allowedFields = ['title', 'description', 'githubLink', 'demoLink', 'projectImage'];
  
  Object.keys(updateData).forEach((key) => {
    if (allowedFields.includes(key)) {
      project[key] = updateData[key];
    }
  });

  await project.save();
  return project;
};

/**
 * Delete project
 * @param {String} projectId - Project ID
 * @param {String} userId - Student user ID
 * @returns {Object} Success message
 */
exports.deleteProject = async (projectId, userId) => {
  const project = await Project.findOne({
    _id: projectId,
    userId,
  });

  if (!project) {
    throw new ErrorResponse('Project not found or unauthorized', 404);
  }

  await project.deleteOne();

  // Remove project reference from user
  await User.findByIdAndUpdate(userId, {
    $pull: { projects: projectId },
  });

  return { message: 'Project deleted successfully' };
};

/**
 * Get student profile
 * @param {String} userId - Student user ID
 * @returns {Object} Student profile
 */
exports.getProfile = async (userId) => {
  const user = await User.findById(userId)
    .populate({
      path: 'projects',
      select: 'title description githubLink demoLink projectImage createdAt',
    })
    .select('-password');

  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  return user;
};
