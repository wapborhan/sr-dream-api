const mongoose = require("mongoose");
const asyncWrapper = require("../middlewares/async");
const Users = require("../models/Users");

const ALLOWED_UPDATE_FIELDS = [
  "name",
  "photoUrl",
  "photo",
  "companyName",
  "address",
  "bio",
  "socialLinks",
  "links",
  "badge",
  "role",
  "subscription",
];

const PAID_SUBSCRIPTIONS = new Set(["silver", "gold", "platinum"]);

/**
 * Normalize a string identifier (email or username) for consistent lookup/storage.
 */
const normalize = (value) => value?.trim().toLowerCase();

/**
 * @desc    Get all users
 * @route   GET /v1/users
 * @access  Public
 */
const getAllUsers = asyncWrapper(async (req, res) => {
  const users = await Users.find({}).sort({ createdAt: -1 }).lean();

  res.status(200).json({
    success: true,
    message: "Users retrieved successfully.",
    total: users.length,
    data: users,
  });
});

/**
 * @desc    Get single user by username
 * @route   GET /v1/users/:username
 * @access  Public
 */
const getSingleUser = asyncWrapper(async (req, res) => {
  const username = normalize(req.params.username);
  const user = await Users.findOne({ username }).lean();

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "User retrieved successfully.",
    data: user,
  });
});

/**
 * @desc    Get single user by email
 * @route   GET /v1/users/email/:email
 * @access  Public
 */
const getUserByEmail = asyncWrapper(async (req, res) => {
  const email = normalize(req.params.email);
  const user = await Users.findOne({ email }).lean();

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "User retrieved successfully.",
    data: user,
  });
});

/**
 * @desc    Create a new user
 * @route   POST /v1/users
 * @access  Public
 */
const createUsers = asyncWrapper(async (req, res) => {
  const userData = req.body;

  if (!userData || Object.keys(userData).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Request body is required.",
    });
  }

  const email = normalize(userData.email);
  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email is required.",
    });
  }

  const username = normalize(userData.username);
  const orConditions = username ? [{ email }, { username }] : [{ email }];
  const existingUser = await Users.findOne({ $or: orConditions }).lean();

  if (existingUser) {
    const isDuplicateUsername = username && existingUser.username === username;
    return res.status(409).json({
      success: false,
      message: isDuplicateUsername
        ? "Username already exists."
        : "Email already exists.",
    });
  }

  const payload = { ...userData, email };
  if (username) {
    payload.username = username;
  }

  const user = await Users.create(payload);

  res.status(201).json({
    success: true,
    message: "User created successfully.",
    data: user,
  });
});

/**
 * @desc    Update user profile by username
 * @route   PUT /v1/users/:username
 * @access  Public
 */
const editSingleUser = asyncWrapper(async (req, res) => {
  const username = normalize(req.params.username);
  const updateData = {};

  for (const field of ALLOWED_UPDATE_FIELDS) {
    if (req.body[field] !== undefined) {
      updateData[field] = req.body[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    return res.status(400).json({
      success: false,
      message: "No valid fields provided for update.",
    });
  }

  const updatedUser = await Users.findOneAndUpdate(
    { username },
    { $set: updateData },
    { new: true, runValidators: true },
  ).lean();

  if (!updatedUser) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    data: updatedUser,
  });
});

/**
 * @desc    Check user admin and subscription status by email
 * @route   GET /v1/users/admin/:email
 * @access  Public
 */
const checkUserAdmin = asyncWrapper(async (req, res) => {
  const email = normalize(req.params.email);
  const user = await Users.findOne({ email }).lean();

  if (!user) {
    return res.status(200).json({ admin: false, subscription: false });
  }

  res.status(200).json({
    admin: user.role === "admin",
    subscription: PAID_SUBSCRIPTIONS.has(user.subscription),
  });
});

/**
 * @desc    Promote a user to admin by ID
 * @route   PATCH /v1/users/admin/:id
 * @access  Public
 */
const makeUserAdmin = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID.",
    });
  }

  const updatedUser = await Users.findByIdAndUpdate(
    id,
    { role: "admin" },
    { new: true },
  ).lean();

  if (!updatedUser) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "User promoted to admin.",
    data: updatedUser,
  });
});

module.exports = {
  getAllUsers,
  getSingleUser,
  getUserByEmail,
  createUsers,
  editSingleUser,
  checkUserAdmin,
  makeUserAdmin,
};
