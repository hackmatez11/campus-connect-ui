const mongoose = require('mongoose');

const referralSchema = new mongoose.Schema(
  {
    fromUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Sender user ID is required'],
      index: true,
    },
    toUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Recipient user ID is required'],
      index: true,
    },
    message: {
      type: String,
      required: [true, 'Referral message is required'],
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
      minlength: [10, 'Message must be at least 10 characters'],
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'accepted', 'rejected'],
        message: '{VALUE} is not a valid status',
      },
      default: 'pending',
    },
    respondedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for efficient querying
referralSchema.index({ fromUser: 1, createdAt: -1 });
referralSchema.index({ toUser: 1, createdAt: -1 });
referralSchema.index({ status: 1 });
referralSchema.index({ fromUser: 1, toUser: 1 });

// Validation to prevent self-referrals
referralSchema.pre('save', function (next) {
  if (this.fromUser.equals(this.toUser)) {
    return next(new Error('Cannot send referral to yourself'));
  }
  next();
});

// Update respondedAt when status changes
referralSchema.pre('save', function (next) {
  if (this.isModified('status') && this.status !== 'pending' && !this.respondedAt) {
    this.respondedAt = new Date();
  }
  next();
});

// Static method to check if referral already exists
referralSchema.statics.referralExists = async function (fromUserId, toUserId) {
  const existingReferral = await this.findOne({
    fromUser: fromUserId,
    toUser: toUserId,
  });
  return !!existingReferral;
};

// Remove version key from JSON response
referralSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.__v;
  return obj;
};

const Referral = mongoose.model('Referral', referralSchema);

module.exports = Referral;
