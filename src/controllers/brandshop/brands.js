const asyncWrapper = require("../../middlewares/async");
const Brand = require("../../models/brandshop/Brand");
const Product = require("../../models/brandshop/Product");

const getAllBrands = asyncWrapper(async (req, res) => {
  const brands = await Brand.find({});

  res.status(200).json({
    success: true,
    message: "Brands retrieved successfully.",
    total: brands.length,
    data: brands,
  });
});

const getProductsByBrand = asyncWrapper(async (req, res) => {
  const { name } = req.params;
  const products = await Product.find({ brand: name });

  res.status(200).json({
    success: true,
    message: "Brand products retrieved successfully.",
    total: products.length,
    data: products,
  });
});

module.exports = {
  getAllBrands,
  getProductsByBrand,
};
