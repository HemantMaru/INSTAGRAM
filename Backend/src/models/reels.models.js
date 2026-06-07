const mongoose = require("mongoose");

const reelSchema = new mongoose.Schema({
  videoUrl: { type: String, required: true },
  caption: { type: String, default: "" },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
  createdAt: { type: Date, default: Date.now },
});

const reelModel = mongoose.model("reels", reelSchema);

module.exports = reelModel;
