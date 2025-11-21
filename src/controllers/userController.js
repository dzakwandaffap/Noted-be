const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const { success, error, notFound } = require('../utils/responseHelper');

const createUser = async (req, res) => {
  try {
    const { username, name, email, password } = req.body;

    if (!username || !name || !email || !password) {
      return error(res, 'All fields are required', 400);
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) return error(res, 'Email already registered', 400);

    const existingUsername = await User.findOne({ username });
    if (existingUsername) return error(res, 'Username already exists', 400);

    const newUser = new User({ username, name, email, password });
    await newUser.save();

    return success(res, newUser, 'User created successfully', 201);
  } catch (err) {
    return error(res, err.message);
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    return success(res, users, 'User list retrieved successfully');
  } catch (err) {
    return error(res, err.message);
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return notFound(res, 'User not found');
    return success(res, user, 'User retrieved successfully');
  } catch (err) {
    return error(res, err.message);
  }
};


const updateUser = async (req, res) => {
  try {
    const { username, name, email, password } = req.body;
    const updateData = { username, name, email };

    if (password && password.trim() !== '') {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) return notFound(res, 'User not found');
    return success(res, user, 'User updated successfully');
  } catch (err) {
    return error(res, err.message);
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return notFound(res, 'User not found');
    return success(res, null, 'User deleted successfully');
  } catch (err) {
    return error(res, err.message);
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const userProfile = await User.findById(userId, '-password');

    if (!userProfile) {
      return notFound(res, 'User not found');
    }

    return success(res, userProfile, 'Profile retrieved successfully');
  } catch (err) {
    return error(res, err.message || 'Failed to fetch profile', 500);
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return error(res, 'User not found');

    const fields = ['username', 'name', 'email', 'bio', 'gender', 'numberPhone'];
    fields.forEach(field => {
      if (req.body[field]) user[field] = req.body[field];
    });

    await user.save();
    return success(res, user, 'Profile updated successfully');
  } catch (err) {
    console.error(err);
    return error(res, 'Failed to update profile');
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getProfile,
  updateProfile,
};
