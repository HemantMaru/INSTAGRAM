const followModel = require("../models/follow.model");
const model_data = require("../models/user.models");

// async function followUserController(req, res) {
//   const followerUser = req.user.username;
//   const followeeUser = req.params.username;
//   if (followerUser == followeeUser) {
//     return res.status(400).json({
//       message: "you cannot follow yourself",
//     });
//   }

//   const isAlreadyFollowing = await followModel.findOne({
//     follower: followerUser,
//     following: followeeUser,
//   });

//   if (isAlreadyFollowing) {
//     return res.status(200).json({
//       message: `${followerUser} are already following ${followeeUser} `,
//       follow: isAlreadyFollowing,
//     });
//   }

//   const IsUserExists = await model_data.findOne({
//     username: followeeUser,
//   });

//   if (!IsUserExists) {
//     return res.status(404).json({
//       message: "You trying follow User does not exists",
//     });
//   }

//   const followRecord = await followModel.create({
//     follower: followerUser,
//     following: followeeUser,
//   });
//   res.status(201).json({
//     follow: followRecord,
//   });
// }

// async function unfollowUserController(req, res) {
//   const followerUser = req.user.username;
//   const followeeUser = req.params.username;

//   const IsUserFollow = await followModel.findOne({
//     follower: followerUser,
//     following: followeeUser,
//   });

//   if (!IsUserFollow) {
//     return res.status(400).json({
//       message: `${followerUser} not followed ${followeeUser} `,
//     });
//   }

//   const unfollow = await followModel.findByIdAndDelete(IsUserFollow._id);
//   res.status(200).json({
//     message: `${followerUser} unfollow ${followeeUser}`,
//   });
// }

async function followUserController(req, res) {
  const followerUser = req.user.username;
  const followeeUser = req.params.username;

  if (followerUser === followeeUser) {
    return res.status(400).json({
      message: "you cannot follow yourself",
    });
  }

  const isAlreadyFollowing = await followModel.findOne({
    follower: followerUser,
    following: followeeUser,
  });

  if (isAlreadyFollowing) {
    // yahan bhi full user data bhej do
    const userData = await model_data.findOne({
      username: followeeUser,
    });

    return res.status(200).json({
      message: "Already following",
      user: userData,
    });
  }

  const IsUserExists = await model_data.findOne({
    username: followeeUser,
  });

  if (!IsUserExists) {
    return res.status(404).json({
      message: "User does not exist",
    });
  }

  await followModel.create({
    follower: followerUser,
    following: followeeUser,
    // user: req.user.id,
  });

  // 👇 yahan full followed user ka data bhej do
  res.status(201).json({
    message: "Followed successfully",
    followers: {
      follower: followerUser,
      following: followeeUser,
      user: IsUserExists,
    },
  });
}

async function unfollowUserController(req, res) {
  const followerUser = req.user.username;
  const followeeUser = req.params.username;

  const IsUserFollow = await followModel.findOne({
    follower: followerUser,
    following: followeeUser,
  });

  if (!IsUserFollow) {
    return res.status(400).json({
      message: "Not followed",
    });
  }

  await followModel.findByIdAndDelete(IsUserFollow._id);

  const userData = await model_data.findOne({
    username: followeeUser,
  });

  res.status(200).json({
    message: "Unfollowed successfully",
    follower: followerUser,
    following: followeeUser,
    user: userData,
  });
}

// async function followersController(req, res) {
//   const followerUser = req.user.username;
//   const followeeUser = req.params.username;

//   const userData = await model_data.findOne({
//     username: followeeUser,
//   });
//   const Followers = await followModel.find({
//     following: followeeUser,
//   });

//   res.status(200).json({
//     message: "Followers retrieved successfully",
//     followers: {
//       Followers,
//       userData,
//     },
//   });
// }

async function followersController(req, res) {
  const username = req.user.username;

  // 1️⃣ Followers (kisne tumhe follow kiya)
  const followerRecords = await followModel.find({
    following: username,
  });

  const followerUsernames = followerRecords.map((f) => f.follower);

  const followers = await model_data.find({
    username: { $in: followerUsernames },
  });

  // 2️⃣ Following (tumne kisko follow kiya)
  const followingRecords = await followModel.find({
    follower: username,
  });

  const followingUsernames = followingRecords.map((f) => f.following);

  const following = await model_data.find({
    username: { $in: followingUsernames },
  });

  res.status(200).json({
    followers,
    following,
    followersCount: followers.length,
    followingCount: following.length,
  });
}
module.exports = {
  followUserController,
  unfollowUserController,
  followersController,
};
