const express = require("express");
const reelRouter = express.Router();
const authmiddleware = require("../middleware/auth.middleware");
const reelLikeController = require("../controllers/reelslike.controller");

reelRouter.post(
  "/reelLiked/:reelId",
  authmiddleware,
  reelLikeController.createReelLike,
);
reelRouter.post(
  "/reelUnliked/:reelId",
  authmiddleware,
  reelLikeController.unReelLike,
);

module.exports = reelRouter;
