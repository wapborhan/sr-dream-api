const express = require("express");
const router = express.Router();

const {
  getAllMenu,
  getSingleMenu,
  createMenu,
  updateMenu,
  deleteMenu,
} = require("../controllers/srhostel/menu");

const {
  getAllUpcomingMeals,
  createUpcomingMeal,
} = require("../controllers/srhostel/upcomingMeals");

const {
  getAllReqMeals,
  getAllServMeals,
  createReqMeal,
  updateReqMeal,
} = require("../controllers/srhostel/reqMeals");

const { getPricingByPath } = require("../controllers/srhostel/pricing");

const {
  createPaymentIntent,
  addPayment,
} = require("../controllers/srhostel/payment");

const {
  getAllHostelUsers,
  getSingleHostelUser,
  createHostelUser,
  makeUserAdmin,
  checkAdminAndSubscription,
} = require("../controllers/srhostel/users");

// =====================================================
// MENU ROUTES
// =====================================================

router.route("/menu").get(getAllMenu).post(createMenu);
router
  .route("/menu/:id")
  .get(getSingleMenu)
  .patch(updateMenu)
  .delete(deleteMenu);

// =====================================================
// UPCOMING MEALS ROUTES
// =====================================================

router.route("/upcoming").get(getAllUpcomingMeals).post(createUpcomingMeal);

// =====================================================
// REQUESTED & SERVED MEALS ROUTES
// =====================================================

router.route("/reqmeals").get(getAllReqMeals).post(createReqMeal);
router.patch("/reqmeals/:id", updateReqMeal);
router.get("/servmeals", getAllServMeals);

// =====================================================
// PRICING & PAYMENT ROUTES
// =====================================================

router.get("/pricing/:path", getPricingByPath);
router.post("/payment-intent", createPaymentIntent);
router.post("/payments", addPayment);

// =====================================================
// HOSTEL USER & ADMIN ROUTES
// =====================================================

router.route("/user").get(getAllHostelUsers).post(createHostelUser);
router.get("/user/admin/:email", checkAdminAndSubscription);
router.get("/user/:email", getSingleHostelUser);
router.patch("/users/admin/:id", makeUserAdmin);

module.exports = router;
