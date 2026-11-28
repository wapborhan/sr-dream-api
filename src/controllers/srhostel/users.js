const mongoose = require("mongoose");
const asyncWrapper = require("../../middlewares/async");
const HostelUser = require("../../models/srhostel/HostelUser");

const getAllHostelUsers = asyncWrapper(async (req, res) => {
  const users = await HostelUser.find({});
  res.status(200).json(users);
});

const getSingleHostelUser = asyncWrapper(async (req, res) => {
  const { email } = req.params;
  const user = await HostelUser.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  res.status(200).json(user);
});

const createHostelUser = asyncWrapper(async (req, res) => {
  const user = await HostelUser.create(req.body);
  res.status(201).json(user);
});

const makeUserAdmin = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  const filter = mongoose.Types.ObjectId.isValid(id)
    ? { _id: new mongoose.Types.ObjectId(id) }
    : { _id: id };

  const updatedUser = await HostelUser.findOneAndUpdate(
    filter,
    { role: "admin" },
    { new: true },
  );

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found." });
  }

  res.status(200).json(updatedUser);
});

const checkAdminAndSubscription = asyncWrapper(async (req, res) => {
  const { email } = req.params;
  const user = await HostelUser.findOne({ email });

  if (!user) {
    return res.status(200).json({ admin: false, subscription: false });
  }

  const admin = user.role === "admin";
  const subscription =
    user.subscription === "silver" ||
    user.subscription === "gold" ||
    user.subscription === "platinum";

  res.status(200).json({ admin, subscription });
});

module.exports = {
  getAllHostelUsers,
  getSingleHostelUser,
  createHostelUser,
  makeUserAdmin,
  checkAdminAndSubscription,
};
