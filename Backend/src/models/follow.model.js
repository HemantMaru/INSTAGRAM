const mongoose = require("mongoose");
let followSchema = new mongoose.Schema(
  {
    follower: {
      type: String,
      required: true,
    },

    following: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      // required: [true, "user id is required for creating an post"],
    },
  },

  {
    timestamps: true,
  },
);
followSchema.index({ follower: 1, following: 1 }, { unique: true });

let followModel = mongoose.model("Follow", followSchema);
module.exports = followModel;
