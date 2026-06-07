let express = require("express");
let bcrypt = require("bcryptjs");
let jwt = require("jsonwebtoken");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
let cookie = require("cookie-parser");
const model_data = require("../models/user.models");
const followModel = require("../models/follow.model");
const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});
async function authRegisterController(req, res) {
  const { email, username, password, Bio, Profile_img } = req.body;
  const IsUserAlreadyExists = await model_data.findOne({
    $or: [{ username }, { email }],
  });

  if (IsUserAlreadyExists) {
    return res.status(409).json({
      message:
        "User already exists " +
        (IsUserAlreadyExists.email == email ? "this email" : "this username "),
    });
  }


  let hash = await bcrypt.hash(password, 10);
  let user = await model_data.create({
    email,
    username,
    password: hash,
    Bio,
    Profile_img,
  });

  let token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
  res.cookie("token", token);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      email: user.email,
      username: user.username,
      Bio: user.Bio,
      Profile_img: user.Profile_img,
    },
  });
}

async function authLoginController(req, res) {
  const { username, email, password } = req.body;
  let user = await model_data
    .findOne({
      $or: [
        {
          username: username,
        },
        {
          email: email,
        },
      ],
    })
    .select("+password");

  if (!user) {
    return res.status(404).json({
      message: "Invalid email and username ",
    });
  }

  let IsPasswordValid = await bcrypt.compare(password, user.password);
  if (!IsPasswordValid) {
    return res.status(401).json({
      message: "Invalid Password",
    });
  }

  let token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
  res.cookie("token", token);

  res.status(200).json({
    message: "User logged-In successfully",
    user: {
      email: user.email,
      username: user.username,
      Bio: user.Bio,
      Profile_img: user.Profile_img,
    },
  });
}

async function authGetmeController(req, res) {
  const userId = req.user.id;
  const user = await model_data.findById(userId);
  res.status(200).json({
    message: "User logged-In successfully",
    user: {
      email: user.email,
      username: user.username,
      Bio: user.Bio,
      Profile_img: user.Profile_img,
    },
  });
}

async function authGetAllUserController(req, res) {
  const userId = req.user.id;
  const alluser = await model_data.find();
  res.status(200).json({
    message: "All User Fetched Successfully",
    alluser,
  });
}

const updateProfileController = async (req, res) => {
  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "cohort2-insta-clone",
  });
  console.log(req.file, req.body);
  //  caption: req.body.caption,
  //   imgUrl: file.url,
  //   user: req.user.id,

  try {
    const userId = req.user.id;
    const { Bio, username } = req.body;

    const user = await model_data.findByIdAndUpdate(
      userId,
      { Bio: req.body.bio, Profile_img: file.url },
      {
        new: true,
      },
    );

    res.status(200).json({
      message: "Profile updated",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  authLoginController,
  authRegisterController,
  authGetmeController,
  updateProfileController,
  authGetAllUserController,
};
