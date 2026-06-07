const mongoose = require("mongoose");
const CommentSchema = new mongoose.Schema(
  {
    Text: {
      type: String,
    },
    ContentType: {
      type: String,
      enum: ["posts", "reels"],
      required: [true],
    },
    ContentId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true],
      refPath: "ContentType",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true],
    },
  },
  {
    timestamps: true,
  },
);

const CommentModel = mongoose.model("Comment", CommentSchema);

module.exports = CommentModel;
