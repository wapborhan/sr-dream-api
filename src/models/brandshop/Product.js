const { model, Schema } = require("mongoose");

const ProductSchema = new Schema(
  {
    name: { type: String },
    brand: { type: String },
    type: { type: String },
    price: { type: Number },
    rating: { type: Number },
    description: { type: String },
    photoUrl: { type: String },
  },
  {
    strict: false,
    versionKey: false,
    timestamps: true,
  },
);

const Product = model("products", ProductSchema);

module.exports = Product;
