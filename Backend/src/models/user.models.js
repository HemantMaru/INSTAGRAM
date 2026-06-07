let mongoose = require("mongoose");

let schema_data = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username already exists"],
    required: [true, "username is required"],
  },
  email: {
    type: String,
    unique: [true, "email already exists"],
    required: ["email is required"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
    select: false,
  },
  Bio: {
    type: String,
    default: "Welcome to my profile 🙂",
  },
  Profile_img: {
    type: String,
    default:
      "https://ik.imagekit.io/hnoglyswo0/avatar-gender-neutral-silhouette-vector-600nw-2470054311.webp",
  },
});

let model_data = mongoose.model("users", schema_data);
module.exports = model_data;
