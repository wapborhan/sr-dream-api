const { model, Schema } = require("mongoose");

const UserSchema = new Schema(
  {
    username: { type: String },
    email: { type: String, required: true },
    name: { type: String },
    photoUrl: { type: String },
    photo: { type: String },
    accountType: { type: String },
    companyName: { type: String },
    address: { type: String },
    bio: { type: String },
    socialLinks: {
      facebook: { type: String },
      twitter: { type: String },
      linkedin: { type: String },
      github: { type: String },
    },
    links: { type: Object },
    profileLikes: { type: Array, default: [] },
    profileViews: { type: Array, default: [] },
    userType: { type: String },
    badge: { type: String },
    role: { type: String },
    subscription: { type: String },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

const Users = model("users", UserSchema);

module.exports = Users;
