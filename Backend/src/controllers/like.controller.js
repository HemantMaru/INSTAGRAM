const likeModel = require("../models/like.model");
const postModel = require("../models/post.model");

async function likeController(req, res) {
  const user = req.user.username;
  const postId = req.params.postId;
  const IsPostExists = await postModel.findById(postId);
  if (!IsPostExists) {
    return res.status(404).json({
      message: "posts not found",
    });
  }

  const IsAlreadylikedPosts = await likeModel.findOne({
    username: user,
    post: postId,
  });
  if (IsAlreadylikedPosts) {
    return res.status(409).json({
      message: "Already postsLiked",
    });
  }

  const likedPosts = await likeModel.create({
    username: user,
    post: postId,
  });
  res.status(201).json({
    message: "posts like successfully",
    likedPosts,
  });
}

async function unLikeController(req, res) {
  const postId = req.params.postId;
  const username = req.user.username;

  const isLiked = await likeModel.findOne({
    post: postId,
    username: username,
  });

  if (!isLiked) {
    return res.status(400).json({
      message: "Post didn't like",
    });
  }

  await likeModel.findOneAndDelete({ _id: isLiked._id });

  return res.status(200).json({
    message: "post un liked successfully.",
  });
}
// async function unLikeController(req, res) {
//   const user = req.user.username;
//   const postId = req.params.postId;
//   const IsAlreadylikedPosts = await likeModel.findOne({
//     username: user,
//     post: postId,
//   });
//   if (!IsAlreadylikedPosts) {
//     return res.status(409).json({
//       message: "post does'nt Liked",
//     });
//   }
//   await likeModel.findByIdAndDelete(IsAlreadylikedPosts._id);
//   res.status(200).json({
//     message: "posts unLike successfully",
//   });
// }

module.exports = {
  likeController,
  unLikeController,
};
