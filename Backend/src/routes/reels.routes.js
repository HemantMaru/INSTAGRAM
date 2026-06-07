const express = require("express");
const reelRouter = express.Router();
const reelController = require("../controllers/reels.controller");
const authmiddleware = require("../middleware/auth.middleware");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
reelRouter.post(
  "/reels",
  upload.single("video"),
  authmiddleware,
  reelController.createReelController,
);

reelRouter.get(
  "/getallreels",
  authmiddleware,
  reelController.getAllReelsController,
);

module.exports = reelRouter;
