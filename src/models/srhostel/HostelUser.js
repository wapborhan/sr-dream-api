const { model, Schema } = require("mongoose");

const HostelUserSchema = new Schema(
  {
    _id: { type: String },
    name: { type: String, required: true },
    photo: { type: String, required: true },
    email: { type: String, required: true },
    badge: { type: String, required: true },
    role: { type: String, required: true },
    subscription: { type: String, required: true },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

// Use a distinct Mongoose model name to avoid colliding with src/models/Users.js
const HostelUser = model("srhostel_users", HostelUserSchema, "users");

module.exports = HostelUser;
