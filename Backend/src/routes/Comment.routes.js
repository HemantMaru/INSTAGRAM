const express = require("express");
const CommentRouter = express.Router();
const CommentController = require("../controllers/Comment.controller");
const middleware = require("../middleware/auth.middleware");
CommentRouter.post("/", middleware, CommentController.CreateComment);
CommentRouter.get("/getdetails", middleware, CommentController.getComments);
CommentRouter.get("/getdetails", middleware, CommentController.getComments);
CommentRouter.delete(
  "/deleteComment/:id",
  middleware,
  CommentController.deleteComment,
);
module.exports = CommentRouter;
