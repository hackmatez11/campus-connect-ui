const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    role: {
      type: String,
      enum: {
        values: ['student', 'alumni', 'admin'],
        message: '{VALUE} is not a valid role',
      },
      default: 'student',
    },
    department: {
      type: String,
      required: [true, 'Please provide a department'],
      trim: true,
    },
    graduationYear: {
      type: Number,
      required: [true, 'Please provide graduation year'],
      min: [1900, 'Invalid graduation year'],
      max: [2100, 'Invalid graduation year'],
    },
    profileImage: {
      type: String,
      default: null,
    },
    resumeUrl: {
      type: String,
      default: null,
    },
    skills: {
      type: [String],
      default: [],
      validate: {
        validator: function (v) {
          return v.length <= 20;
        },
        message: 'Cannot have more than 20 skills',
      },
    },
    projects: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
      },
    ],
    verificationStatus: {
      type: String,
      enum: {
        values: ['not_attempted', 'pending', 'verified', 'gold'],
        message: '{VALUE} is not a valid verification status',
      },
      default: 'not_attempted',
    },
    badgeLevel: {
      type: String,
      enum: ['none', 'bronze', 'silver', 'gold'],
      default: 'none',
    },
    referralsSent: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Referral',
      },
    ],
    referralsReceived: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Referral',
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for performance optimization
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ role: 1 });
userSchema.index({ verificationStatus: 1 });
userSchema.index({ department: 1 });
userSchema.index({ graduationYear: 1 });
userSchema.index({ skills: 1 });

// Text index for search functionality
userSchema.index({ name: 'text', skills: 'text' });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Virtual for referral counts
userSchema.virtual('referralsSentCount').get(function () {
  return this.referralsSent ? this.referralsSent.length : 0;
});

userSchema.virtual('referralsReceivedCount').get(function () {
  return this.referralsReceived ? this.referralsReceived.length : 0;
});

// Remove sensitive data from JSON response
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
