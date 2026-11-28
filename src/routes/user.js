const router = require("express").Router();

const {
  getAllUsers,
  createUsers,
  getSingleUser,
  editSingleUser,
  getUserByEmail,
  checkUserAdmin,
  makeUserAdmin,
} = require("../controllers/users");

// Public routes
router.route("/").get(getAllUsers).post(createUsers);

// Email & admin routes
router.get("/email/:email", getUserByEmail);
router.get("/admin/:email", checkUserAdmin);
router.patch("/admin/:id", makeUserAdmin);

// User-specific routes
router.route("/:username").get(getSingleUser).put(editSingleUser);

module.exports = router;
