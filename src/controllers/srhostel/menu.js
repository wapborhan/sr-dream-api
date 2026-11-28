const mongoose = require("mongoose");
const asyncWrapper = require("../../middlewares/async");
const Menu = require("../../models/srhostel/Menu");

const getAllMenu = asyncWrapper(async (req, res) => {
  const meals = await Menu.find({});
  res.status(200).json(meals);
});

const getSingleMenu = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid meal ID." });
  }

  const meal = await Menu.findById(id);

  if (!meal) {
    return res.status(404).json({ message: "Meal not found." });
  }

  res.status(200).json(meal);
});

const createMenu = asyncWrapper(async (req, res) => {
  const meal = await Menu.create(req.body);
  res.status(201).json(meal);
});

const updateMenu = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid meal ID." });
  }

  const updateFields = [
    "meal_image",
    "meal_title",
    "meal_category",
    "price",
    "rating",
    "description",
  ];

  const update = {};
  updateFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      update[field] = req.body[field];
    }
  });

  const meal = await Menu.findByIdAndUpdate(id, update, { new: true });

  if (!meal) {
    return res.status(404).json({ message: "Meal not found." });
  }

  res.status(200).json(meal);
});

const deleteMenu = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid meal ID." });
  }

  const result = await Menu.deleteOne({ _id: id });
  res.status(200).json(result);
});

module.exports = {
  getAllMenu,
  getSingleMenu,
  createMenu,
  updateMenu,
  deleteMenu,
};
