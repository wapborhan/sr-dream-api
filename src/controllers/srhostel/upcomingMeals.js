const asyncWrapper = require("../../middlewares/async");
const UpMenu = require("../../models/srhostel/UpMenu");

const getAllUpcomingMeals = asyncWrapper(async (req, res) => {
  const meals = await UpMenu.find({});
  res.status(200).json(meals);
});

const createUpcomingMeal = asyncWrapper(async (req, res) => {
  const meal = await UpMenu.create(req.body);
  res.status(201).json(meal);
});

module.exports = {
  getAllUpcomingMeals,
  createUpcomingMeal,
};
