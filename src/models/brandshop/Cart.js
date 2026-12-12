const { model, Schema } = require("mongoose");

const CartSchema = new Schema(
  {
    user_id: { type: String },
    product_id: { type: String },
    quantity: { type: Number },
  },
  {
    strict: false,
    versionKey: false,
    timestamps: true,
    collection: "cart",
  },
);

const Cart = model("cart", CartSchema);

module.exports = Cart;
