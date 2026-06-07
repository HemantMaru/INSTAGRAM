let express = require("express");
let authRouterController = require("../controllers/auth.controller");
const authmiddleware = require("../middleware/auth.middleware");
let authroutes = express.Router();
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

authroutes.post("/register", authRouterController.authRegisterController);

authroutes.post("/login", authRouterController.authLoginController);
authroutes.get(
  "/get-me",
  authmiddleware,
  authRouterController.authGetmeController,
);

authroutes.get(
  "/all-users",
  authmiddleware,
  authRouterController.authGetAllUserController,
);

authroutes.put(
  "/profile-update",
  upload.single("ProfileImage"),
  authmiddleware,
  authRouterController.updateProfileController,
);

module.exports = authroutes;
