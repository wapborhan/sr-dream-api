const mongoose = require("mongoose");
const asyncWrapper = require("../../middlewares/async");
const Product = require("../../models/brandshop/Product");

const getAllProducts = asyncWrapper(async (req, res) => {
  const products = await Product.find({}).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Products retrieved successfully.",
    total: products.length,
    data: products,
  });
});

const createProduct = asyncWrapper(async (req, res) => {
  const product = await Product.create(req.body);

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: product,
  });
});

const getSingleProduct = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID.",
      data: null,
    });
  }

  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
      data: null,
    });
  }

  res.status(200).json({
    success: true,
    message: "Product retrieved successfully.",
    data: product,
  });
});

const updateProduct = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID.",
      data: null,
    });
  }

  const allowedFields = [
    "name",
    "brand",
    "type",
    "price",
    "rating",
    "description",
    "photoUrl",
  ];

  const updateData = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updateData[field] = req.body[field];
    }
  });

  const product = await Product.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
      data: null,
    });
  }

  res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: product,
  });
});

module.exports = {
  getAllProducts,
  createProduct,
  getSingleProduct,
  updateProduct,
};
