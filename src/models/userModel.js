const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    validate: {
      validator: function (v) {
        return v.length >= 3;
      },
      message: 'Username must be at least 3 characters',
    }
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    validate: {
      validator: function (v) {
        return v.length >= 6;
      },
      message: 'Password must be at least 6 characters',
    }
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  image: {
    type: String,
    default: null,
    validate: {
      validator: function (v) {
        if (!v) return true;
        const validExtensions = ['.png', '.jpg', '.jpeg'];
        const extension = path.extname(v);
        return validExtensions.includes(extension);
      },
      message: 'Image must be a valid .png, .jpg, or .jpeg file',
    },
  },
  numberPhone: {
    type: String,
    default: null,
    validate: {
      validator: function (v) {
        if (!v) return true; // skip kalau null
        return /^\+62\d+$/.test(v);
      },
      message: 'Phone Number must start with +62 and contain only numbers after it',
    },
  },
  bio: {
    type: String,
    default: null,
    validate: {
      validator: function (v) {
        if (!v) return true; 
        return v.length <= 120;
      },
      message: 'Bio cannot exceed 120 characters',
    },
  },
  gender: {
    type: String,
    enum: ['male', 'female'],
    default: null,
  },
});

// hashing
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

const User = mongoose.model('User', userSchema);
module.exports = User;
