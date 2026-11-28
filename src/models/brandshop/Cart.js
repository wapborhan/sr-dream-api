const { model, Schema } = require("mongoose");

const CartSchema = new Schema(
  {},
  {
    strict: false,
    versionKey: false,
    timestamps: true,
    collection: "cart",
  },
);

const Cart = model("cart", CartSchema);

module.exports = Cart;
