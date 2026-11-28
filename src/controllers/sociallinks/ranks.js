const asyncWrapper = require("../../middlewares/async");
const Users = require("../../models/Users");

const rankUser = asyncWrapper(async (req, res) => {
  const users = await Users.find({}).limit(10).lean();

  const sortedUsers = users.sort((a, b) => {
    const profileLikesDiff =
      (b.profileLikes?.length || 0) - (a.profileLikes?.length || 0);
    if (profileLikesDiff !== 0) return profileLikesDiff;

    return (b.profileViews?.length || 0) - (a.profileViews?.length || 0);
  });

  res.status(200).json(sortedUsers);
});

module.exports = {
  rankUser,
};
