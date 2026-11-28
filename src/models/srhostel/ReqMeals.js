const { model, Schema } = require("mongoose");

const ReqMealsSchema = new Schema(
  {
    meal_title: String,
    meal_category: String,
    meal_image: String,
    ingredients: [String],
    description: String,
    price: Number,
    rating: Number,
    likes_count: Number,
    reviews: Number,
    req_name: String,
    req_email: String,
    req_date: Date,
    status: String,
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

const ReqMeals = model("reqmeals", ReqMealsSchema);

module.exports = ReqMeals;
