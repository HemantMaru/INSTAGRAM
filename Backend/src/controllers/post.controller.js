const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");
const authmiddleware = require("../middleware/auth.middleware");
const likeModel = require("../models/like.model");
const model_data = require("../models/user.models");
const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

let decoded = null;

async function createPostController(req, res) {
  console.log(req.body, req.file);

  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "cohort2-insta-clone",
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: req.user.id,
  });

  res.status(201).json({
    mesage: "Post Created Successfully",
    post,
  });
}

async function getPostController(req, res) {
  let userId = req.user.id;
  let posts = await postModel
    .find({
      user: userId,
    })
    .populate("user");

  res.status(200).json({
    message: "post fetched successfully",
    posts,
  });
}

async function getPostdetailsController(req, res) {
  let userId = req.user.id;
  let postsId = req.params.postsId;
  let posts = await postModel.findById(postsId).populate("user");
  if (!posts) {
    return res.status(404).json({
      message: "posts not found",
    });
  }

  // let isValidUser = posts.user.toString() === userId;
  // if (!isValidUser) {
  //   return res.status(403).json({
  //     message: "forbiden content",
  //   });
  // }
  res.status(200).json({
    message: "posts fetched successfully",
    posts,
  });
}

async function getFeedController(req, res) {
  let user = req.user;
  let post = await Promise.all(
    (await postModel.find().populate("user").lean()).map(async (post) => {
      const Liked = await likeModel.find({
        username: user.username,
        post: post._id,
      });

      post.isLiked = Liked.length > 0;

      return post;
    }),
  );

  res.status(200).json({
    message: "all post fetched successfully",
    post,
  });
}

async function getProfileDetailsController(req, res) {
  const user = await model_data.findById(req.params.userId);
  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }
  const posts = await postModel.find({ user: user._id });
  // if (!posts) {
  //   return res.status(404).json({
  //     message: "posts not found",
  //   });
  // }
  res.status(200).json({
    message: "posts fetched successfully",
    user,
    posts,
  });
}

module.exports = {
  createPostController,
  getPostController,
  getPostdetailsController,
  getFeedController,
  getProfileDetailsController,
};
