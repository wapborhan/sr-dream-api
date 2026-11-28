const asyncWrapper = require("../../middlewares/async");
const Users = require("../../models/Users");

const getSingleLiked = asyncWrapper(async (req, res) => {
  const username = req.params.username?.trim().toLowerCase();
  const result = await Users.findOne({ username }).lean();

  if (!result) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  res.status(200).json(result.profileLikes || []);
});

const createProfileLike = asyncWrapper(async (req, res) => {
  const username = req.params.username?.trim().toLowerCase();
  const { liker } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username is required" });
  }

  if (!liker) {
    return res.status(400).json({ error: "Liker is required" });
  }

  const user = await Users.findOne({ username });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (!Array.isArray(user.profileLikes)) {
    user.profileLikes = [];
  }

  if (user.profileLikes.includes(liker)) {
    return res.status(409).json({ error: "Username already exists" });
  }

  user.profileLikes.push(liker);
  await user.save();

  res.status(200).json({
    success: true,
    message: "Liked Successfully",
    data: user.profileLikes,
  });
});

module.exports = {
  getSingleLiked,
  createProfileLike,
};
