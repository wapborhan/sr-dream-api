const mongoose = require("mongoose");
const asyncWrapper = require("../../middlewares/async");
const ReqMeals = require("../../models/srhostel/ReqMeals");

const getAllReqMeals = asyncWrapper(async (req, res) => {
  const { email } = req.query;
  const filter = email ? { req_email: email } : {};
  const meals = await ReqMeals.find(filter);
  res.status(200).json(meals);
});

const getAllServMeals = asyncWrapper(async (req, res) => {
  const meals = await ReqMeals.find({});
  res.status(200).json(meals);
});

const createReqMeal = asyncWrapper(async (req, res) => {
  const meal = await ReqMeals.create(req.body);
  res.status(201).json(meal);
});

const updateReqMeal = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid requested meal ID." });
  }

  const meal = await ReqMeals.findByIdAndUpdate(
    id,
    { status: req.body?.status },
    { new: true },
  );

  if (!meal) {
    return res.status(404).json({ message: "Requested meal not found." });
  }

  res.status(200).json(meal);
});

module.exports = {
  getAllReqMeals,
  getAllServMeals,
  createReqMeal,
  updateReqMeal,
};
