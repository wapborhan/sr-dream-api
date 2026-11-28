const { model, Schema } = require("mongoose");

const UpMenuSchema = new Schema(
  {
    meal_title: String,
    meal_category: String,
    meal_image: String,
    ingredients: [String],
    description: String,
    price: Number,
    rating: Number,
    time: Date,
    likes_count: Number,
    reviews: Number,
    distributor_name: String,
    distributor_email: String,
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

const UpMenu = model("upcomingmenus", UpMenuSchema);

module.exports = UpMenu;
