const CommentModel = require("../models/comments.models");
const PostModel = require("../models/post.model");
const ReelModel = require("../models/reels.models");
async function CreateComment(req, res) {
  const { Text, ContentType, ContentId } = req.body;
  if (!Text || !ContentId || !ContentType) {
    return res.status(400).json({
      message: "Missing Details",
    });
  }
  if (!["posts", "reels"].includes(ContentType)) {
    return res.status(400).json({
      messgae: "Invalid Details",
    });
  }

  let Content = null;
  if (ContentType === "posts") {
    Content = await PostModel.findById(ContentId);
  } else {
    Content = await ReelModel.findById(ContentId);
  }

  if (!Content) {
    return res.status(404).json({ message: "Content not found" });
  }

  const comment = await CommentModel.create({
    Text,
    user: req.user.id,
    ContentType,
    ContentId,
    feed: Content,
  });

  res.status(201).json({
    message: "Comment added",
    comment,
  });
}

const getComments = async (req, res) => {
  try {
    const { ContentType, ContentId } = req.query;

    const comments = await CommentModel.find({
      ContentType,
      ContentId,
    }).populate("user");

    res.status(200).json({ comments });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    await CommentModel.findByIdAndDelete(id);

    res.status(200).json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
module.exports = {
  CreateComment,
  getComments,
  deleteComment,
};
