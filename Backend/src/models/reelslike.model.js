const mongoose = require("mongoose");
const reelLikeSchema = new mongoose.Schema(
  {
    reel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "reels",
      required: [true, "reel id is required for creating a reel like"],
    },
    username: String,
  },
  {
    timestamps: true,
  },
);
reelLikeSchema.index({ reel: 1, username: 1 }, { unique: true });
const reelLikeModel = mongoose.model("reelLike", reelLikeSchema);

module.exports = reelLikeModel;
