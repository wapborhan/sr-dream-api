const mongoose = require("mongoose");
const asyncWrapper = require("../../middlewares/async");
const Cart = require("../../models/brandshop/Cart");

const getCart = asyncWrapper(async (req, res) => {
  const items = await Cart.find({});

  res.status(200).json({
    success: true,
    message: "Cart retrieved successfully.",
    total: items.length,
    data: items,
  });
});

const addToCart = asyncWrapper(async (req, res) => {
  const item = await Cart.create(req.body);

  res.status(201).json({
    success: true,
    message: "Item added to cart successfully.",
    data: item,
  });
});

const deleteCartItem = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  const filter = mongoose.Types.ObjectId.isValid(id)
    ? { _id: new mongoose.Types.ObjectId(id) }
    : { _id: id };

  const result = await Cart.collection.deleteOne(filter);

  if (result.deletedCount === 0) {
    return res.status(404).json({
      success: false,
      message: "Cart item not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Cart item deleted successfully.",
    data: result,
  });
});

module.exports = {
  getCart,
  addToCart,
  deleteCartItem,
};
