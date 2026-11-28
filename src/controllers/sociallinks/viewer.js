const asyncWrapper = require("../../middlewares/async");
const Users = require("../../models/Users");

const getSingleViewed = asyncWrapper(async (req, res) => {
  const username = req.params.username?.trim().toLowerCase();
  const result = await Users.findOne({ username }).lean();

  if (!result) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  res.status(200).json(result);
});

const createProfileView = asyncWrapper(async (req, res) => {
  const username = req.params.username?.trim().toLowerCase();
  const { viewer } = req.body;

  if (!viewer) {
    return res.status(400).json({ error: "Viewer is required" });
  }

  const user = await Users.findOne({ username });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (!Array.isArray(user.profileViews)) {
    user.profileViews = [];
  }

  if (user.profileViews.includes(viewer)) {
    return res
      .status(200)
      .json({ message: "Profile view from this user already exists" });
  }

  user.profileViews.push(viewer);
  await user.save();

  res.status(200).json({
    success: true,
    message: "Profile view added successfully",
    data: user.profileViews,
  });
});

module.exports = {
  getSingleViewed,
  createProfileView,
};
