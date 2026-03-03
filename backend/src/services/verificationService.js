const { Assessment, Question, User } = require('../models');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Take assessment for a student
 * @param {String} userId - Student user ID
 * @param {Array} skills - Skills to test
 * @param {Array} answers - User's answers
 * @returns {Object} Assessment result
 */
exports.takeAssessment = async (userId, skills, answers) => {
  // Check if user can retake assessment
  const retakeCheck = await Assessment.canRetakeAssessment(userId);
  
  if (!retakeCheck.canRetake) {
    throw new ErrorResponse(retakeCheck.message, 400);
  }

  // Get user to verify they are a student
  const user = await User.findById(userId);
  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  if (user.role !== 'student') {
    throw new ErrorResponse('Only students can take assessments', 403);
  }

  // Get random questions based on skills
  const questionsPerSkill = Math.ceil(10 / skills.length);
  const questions = await Question.getQuestionsBySkills(skills, questionsPerSkill);

  if (questions.length === 0) {
    throw new ErrorResponse('No questions available for the selected skills', 404);
  }

  // Grade the assessment
  let correctAnswers = 0;
  const gradedQuestions = questions.map((question, index) => {
    const userAnswer = answers[index];
    const isCorrect = userAnswer === question.correctAnswer;
    
    if (isCorrect) {
      correctAnswers++;
    }

    return {
      questionId: question._id,
      skill: question.skill,
      questionText: question.questionText,
      selectedAnswer: userAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
    };
  });

  // Calculate score
  const totalQuestions = questions.length;
  const score = (correctAnswers / totalQuestions) * 100;
  const threshold = parseInt(process.env.ASSESSMENT_PASS_THRESHOLD || '70');

  // Determine status and badge
  let status = 'failed';
  let badgeLevel = 'none';

  if (score >= threshold) {
    status = 'passed';
    
    // Assign badge based on score
    if (score >= 90) {
      badgeLevel = 'gold';
    } else if (score >= 80) {
      badgeLevel = 'silver';
    } else {
      badgeLevel = 'bronze';
    }
  }

  // Create assessment record
  const assessment = await Assessment.create({
    userId,
    score,
    status,
    badgeAwarded: badgeLevel,
    questions: gradedQuestions,
    totalQuestions,
    correctAnswers,
  });

  // Update user verification status and badge
  if (status === 'passed') {
    user.verificationStatus = badgeLevel === 'gold' ? 'gold' : 'verified';
    user.badgeLevel = badgeLevel;
    await user.save();
  } else {
    user.verificationStatus = 'not_attempted';
    await user.save();
  }

  return {
    assessment,
    passed: status === 'passed',
    score,
    badgeAwarded: badgeLevel,
    totalQuestions,
    correctAnswers,
  };
};

/**
 * Get assessment history for a user
 * @param {String} userId - User ID
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Assessment history with pagination
 */
exports.getAssessmentHistory = async (userId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const assessments = await Assessment.find({ userId })
    .sort({ attemptedAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('-questions'); // Exclude detailed questions for list view

  const total = await Assessment.countDocuments({ userId });
  const pages = Math.ceil(total / limit);

  return {
    assessments,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
};

/**
 * Get assessment details
 * @param {String} assessmentId - Assessment ID
 * @param {String} userId - User ID
 * @returns {Object} Assessment details
 */
exports.getAssessmentDetails = async (assessmentId, userId) => {
  const assessment = await Assessment.findOne({
    _id: assessmentId,
    userId,
  });

  if (!assessment) {
    throw new ErrorResponse('Assessment not found', 404);
  }

  return assessment;
};
