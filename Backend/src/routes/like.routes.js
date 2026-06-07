const express = require("express");
const likedController = require("../controllers/like.controller");
const authmiddleware = require("../middleware/auth.middleware");
const likeRoutes = express.Router();
likeRoutes.post(
  "/like/:postId",
  authmiddleware,
  likedController.likeController,
);
likeRoutes.post(
  "/unlike/:postId",
  authmiddleware,
  likedController.unLikeController,
);
module.exports = likeRoutes;
