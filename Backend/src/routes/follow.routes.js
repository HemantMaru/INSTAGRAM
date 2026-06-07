const express = require("express");
const followrouter = express.Router();
const followerController = require("../controllers/follow.controller");
const authmiddleware = require("../middleware/auth.middleware");
followrouter.post(
  "/follow/:username",
  authmiddleware,
  followerController.followUserController,
);

followrouter.post(
  "/unfollow/:username",
  authmiddleware,
  followerController.unfollowUserController,
);

followrouter.get(
  "/followers",
  authmiddleware,
  followerController.followersController,
);

module.exports = followrouter;
