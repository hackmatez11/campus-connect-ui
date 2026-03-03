const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, 'Skill is required'],
      trim: true,
      lowercase: true,
      index: true,
    },
    questionText: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
      maxlength: [1000, 'Question text cannot exceed 1000 characters'],
    },
    options: {
      type: [String],
      required: [true, 'Options are required'],
      validate: {
        validator: function (v) {
          return v.length >= 2 && v.length <= 6;
        },
        message: 'Question must have between 2 and 6 options',
      },
    },
    correctAnswer: {
      type: String,
      required: [true, 'Correct answer is required'],
      validate: {
        validator: function (v) {
          return this.options.includes(v);
        },
        message: 'Correct answer must be one of the provided options',
      },
    },
    difficulty: {
      type: String,
      enum: {
        values: ['easy', 'medium', 'hard'],
        message: '{VALUE} is not a valid difficulty level',
      },
      default: 'medium',
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Creator ID is required'],
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for efficient querying
questionSchema.index({ skill: 1, difficulty: 1, isActive: 1 });
questionSchema.index({ createdBy: 1 });

// Static method to get random questions by skill
questionSchema.statics.getRandomQuestions = async function (skill, count = 10, difficulty = null) {
  const query = {
    skill: skill.toLowerCase(),
    isActive: true,
  };

  if (difficulty) {
    query.difficulty = difficulty;
  }

  const questions = await this.aggregate([
    { $match: query },
    { $sample: { size: count } },
    {
      $project: {
        skill: 1,
        questionText: 1,
        options: 1,
        correctAnswer: 1,
        difficulty: 1,
      },
    },
  ]);

  return questions;
};

// Static method to get questions by multiple skills
questionSchema.statics.getQuestionsBySkills = async function (skills, questionsPerSkill = 5) {
  const questions = [];

  for (const skill of skills) {
    const skillQuestions = await this.getRandomQuestions(skill, questionsPerSkill);
    questions.push(...skillQuestions);
  }

  return questions;
};

// Remove version key from JSON response
questionSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.__v;
  return obj;
};

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;
