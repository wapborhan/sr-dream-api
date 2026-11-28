const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  createProduct,
  getSingleProduct,
  updateProduct,
} = require("../controllers/brandshop/products");

const {
  getAllBrands,
  getProductsByBrand,
} = require("../controllers/brandshop/brands");

const {
  getCart,
  addToCart,
  deleteCartItem,
} = require("../controllers/brandshop/cart");

// =====================================================
// PRODUCT ROUTES
// =====================================================

router.route("/products").get(getAllProducts).post(createProduct);
router.route("/products/:id").get(getSingleProduct).put(updateProduct);
router.route("/product/:id").get(getSingleProduct).put(updateProduct);

// =====================================================
// BRAND ROUTES
// =====================================================

router.get("/brands", getAllBrands);
router.get("/brands/:name", getProductsByBrand);

// =====================================================
// CART ROUTES
// =====================================================

router.route("/cart").get(getCart).post(addToCart);
router.delete("/cart/:id", deleteCartItem);

module.exports = router;
