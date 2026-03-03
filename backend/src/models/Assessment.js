const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    score: {
      type: Number,
      required: [true, 'Score is required'],
      min: [0, 'Score cannot be negative'],
      max: [100, 'Score cannot exceed 100'],
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'passed', 'failed'],
        message: '{VALUE} is not a valid status',
      },
      required: [true, 'Status is required'],
    },
    badgeAwarded: {
      type: String,
      enum: ['none', 'bronze', 'silver', 'gold'],
      default: 'none',
    },
    attemptedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    questions: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Question',
        },
        skill: String,
        questionText: String,
        selectedAnswer: String,
        correctAnswer: String,
        isCorrect: Boolean,
      },
    ],
    totalQuestions: {
      type: Number,
      required: true,
    },
    correctAnswers: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient querying of user's assessment history
assessmentSchema.index({ userId: 1, attemptedAt: -1 });
assessmentSchema.index({ status: 1 });
assessmentSchema.index({ badgeAwarded: 1 });

// Static method to check if user can retake assessment
assessmentSchema.statics.canRetakeAssessment = async function (userId) {
  const retryDays = parseInt(process.env.ASSESSMENT_RETRY_DAYS || '7');
  const lastAttempt = await this.findOne({ userId })
    .sort({ attemptedAt: -1 })
    .select('attemptedAt status');

  if (!lastAttempt) {
    return { canRetake: true, message: 'No previous attempts found' };
  }

  const daysSinceLastAttempt = Math.floor(
    (Date.now() - lastAttempt.attemptedAt) / (1000 * 60 * 60 * 24)
  );

  if (daysSinceLastAttempt >= retryDays) {
    return { canRetake: true, message: 'Retry period has elapsed' };
  }

  const daysRemaining = retryDays - daysSinceLastAttempt;
  return {
    canRetake: false,
    message: `You must wait ${daysRemaining} more day(s) before retaking the assessment`,
    daysRemaining,
    lastAttemptDate: lastAttempt.attemptedAt,
  };
};

// Virtual for percentage
assessmentSchema.virtual('percentage').get(function () {
  return (this.correctAnswers / this.totalQuestions) * 100;
});

// Remove version key from JSON response
assessmentSchema.methods.toJSON = function () {
  const obj = this.toObject({ virtuals: true });
  delete obj.__v;
  return obj;
};

const Assessment = mongoose.model('Assessment', assessmentSchema);

module.exports = Assessment;
