const express = require("express");
const postRouter = express.Router();
const postController = require("../controllers/post.controller");
const authmiddleware = require("../middleware/auth.middleware");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

/**
 * POST /api/posts [protected]
 * - req.body = { caption,image-file }
 */
postRouter.post(
  "/",
  upload.single("image"),
  authmiddleware,
  postController.createPostController,
);

postRouter.get("/", authmiddleware, postController.getPostController);
postRouter.get(
  "/details/:postsId",
  authmiddleware,
  postController.getPostdetailsController,
);

postRouter.get(
  "/ProfileDetails/:userId",
  authmiddleware,
  postController.getProfileDetailsController,
);

postRouter.get("/feed", authmiddleware, postController.getFeedController);

module.exports = postRouter;
