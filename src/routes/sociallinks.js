const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  createUsers,
  getSingleUser,
  editSingleUser,
} = require("../controllers/users");

const {
  getSingleLiked,
  createProfileLike,
} = require("../controllers/sociallinks/liked");

const {
  getSingleViewed,
  createProfileView,
} = require("../controllers/sociallinks/viewer");

const { rankUser } = require("../controllers/sociallinks/ranks");

router.route("/users").get(getAllUsers).post(createUsers);
router.route("/user/:username").get(getSingleUser).put(editSingleUser);
router.route("/liked/:username").get(getSingleLiked).post(createProfileLike);
router.route("/views/:username").get(getSingleViewed).post(createProfileView);
router.route("/ranks").get(rankUser);

module.exports = router;
