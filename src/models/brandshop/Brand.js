const { model, Schema } = require("mongoose");

const BrandSchema = new Schema(
  {
    name: { type: String },
    image: { type: String },
    address: { type: String },
  },
  {
    strict: false,
    versionKey: false,
    timestamps: true,
  },
);

const Brand = model("brands", BrandSchema);

module.exports = Brand;
