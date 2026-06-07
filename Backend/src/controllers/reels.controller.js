const reelModel = require("../models/reels.models");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");
const authmiddleware = require("../middleware/auth.middleware");
const reelLikeModel = require("../models/reelslike.model");
// const likeModel = require("../models/like.model");
const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

let decoded = null;

async function createReelController(req, res) {
  console.log(req.body, req.file);

  if (!req.file) {
    return res.status(400).json({ message: "Video file required" });
  }

  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "cohort2-insta-clone",
  });

  const reels = await reelModel.create({
    caption: req.body.caption,
    videoUrl: req.file ? file.url : "",
    user: req.user.id,
  });

  res.status(201).json({
    message: "Reel Created Successfully",
    reels,
  });
}

async function getAllReelsController(req, res) {
  let user = req.user;
  let reels = await Promise.all(
    (await reelModel.find().populate("user").lean()).map(async (reel) => {
      const Liked = await reelLikeModel.find({
        username: user.username,
        reel: reel._id,
      });

      reel.isLiked = Liked.length > 0;

      return reel;
    }),
  );

  res.status(200).json({
    message: "All Reels Fetched Successfully",
    reels,
  });
}

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    await Comment.findByIdAndDelete(id);

    res.status(200).json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
module.exports = {
  createReelController,
  getAllReelsController,
  deleteComment,
};
