const { studentService, verificationService } = require('../services');
const { asyncHandler, ApiResponse } = require('../utils');

/**
 * @desc    Get student profile
 * @route   GET /api/students/me
 * @access  Private (Student)
 */
exports.getProfile = asyncHandler(async (req, res) => {
  const user = await studentService.getProfile(req.user._id);

  ApiResponse.success(res, 200, 'Profile retrieved successfully', { user });
});

/**
 * @desc    Update student profile
 * @route   PUT /api/students/update-profile
 * @access  Private (Student)
 */
exports.updateProfile = asyncHandler(async (req, res) => {
  const user = await studentService.updateProfile(req.user._id, req.body);

  ApiResponse.success(res, 200, 'Profile updated successfully', { user });
});

/**
 * @desc    Add a new project
 * @route   POST /api/students/add-project
 * @access  Private (Student)
 */
exports.addProject = asyncHandler(async (req, res) => {
  const project = await studentService.addProject(req.user._id, req.body);

  ApiResponse.success(res, 201, 'Project added successfully', { project });
});

/**
 * @desc    Get student's projects
 * @route   GET /api/students/projects
 * @access  Private (Student)
 */
exports.getProjects = asyncHandler(async (req, res) => {
  const projects = await studentService.getProjects(req.user._id);

  ApiResponse.success(res, 200, 'Projects retrieved successfully', { projects });
});

/**
 * @desc    Update a project
 * @route   PUT /api/students/projects/:projectId
 * @access  Private (Student)
 */
exports.updateProject = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const project = await studentService.updateProject(projectId, req.user._id, req.body);

  ApiResponse.success(res, 200, 'Project updated successfully', { project });
});

/**
 * @desc    Delete a project
 * @route   DELETE /api/students/projects/:projectId
 * @access  Private (Student)
 */
exports.deleteProject = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const result = await studentService.deleteProject(projectId, req.user._id);

  ApiResponse.success(res, 200, result.message, null);
});

/**
 * @desc    Take assessment
 * @route   POST /api/students/take-assessment
 * @access  Private (Student)
 */
exports.takeAssessment = asyncHandler(async (req, res) => {
  const { skills, answers } = req.body;
  
  const result = await verificationService.takeAssessment(req.user._id, skills, answers);

  ApiResponse.success(res, 200, 'Assessment completed successfully', result);
});

/**
 * @desc    Get assessment history
 * @route   GET /api/students/assessment-history
 * @access  Private (Student)
 */
exports.getAssessmentHistory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const result = await verificationService.getAssessmentHistory(req.user._id, page, limit);

  ApiResponse.paginated(
    res,
    200,
    'Assessment history retrieved successfully',
    result.assessments,
    result.pagination
  );
});

/**
 * @desc    Get assessment details
 * @route   GET /api/students/assessments/:assessmentId
 * @access  Private (Student)
 */
exports.getAssessmentDetails = asyncHandler(async (req, res) => {
  const { assessmentId } = req.params;
  
  const assessment = await verificationService.getAssessmentDetails(assessmentId, req.user._id);

  ApiResponse.success(res, 200, 'Assessment details retrieved successfully', { assessment });
});
