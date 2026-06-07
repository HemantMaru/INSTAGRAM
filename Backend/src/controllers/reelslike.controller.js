const reelModel = require("../models/reels.models");
const reelLikeModel = require("../models/reelslike.model");

async function createReelLike(req, res) {
  const user = req.user.username;
  const reelId = req.params.reelId;
  const IsPostExists = await reelModel.findById(reelId);
  if (!IsPostExists) {
    return res.status(404).json({
      message: "reels not found",
    });
  }

  const IsAlreadylikedPosts = await reelLikeModel.findOne({
    username: user,
    reel: reelId,
  });
  if (IsAlreadylikedPosts) {
    return res.status(409).json({
      message: "Already reelsLiked",
    });
  }

  const likedReels = await reelLikeModel.create({
    username: user,
    reel: reelId,
  });
  res.status(201).json({
    message: "reels like successfully",
    likedReels,
  });
}

async function unReelLike(req, res) {
  const reelId = req.params.reelId;
  const username = req.user.username;

  const isLiked = await reelLikeModel.findOne({
    reel: reelId,
    username: username,
  });

  if (!isLiked) {
    return res.status(400).json({
      message: "Reels didn't like",
    });
  }

  await reelLikeModel.findOneAndDelete({ _id: isLiked._id });

  return res.status(200).json({
    message: "reels unliked successfully.",
    unlikedReels: isLiked,
  });
}

module.exports = {
  createReelLike,
  unReelLike,
};
