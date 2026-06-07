const jwt = require("jsonwebtoken");
async function authmiddleware(req, res, next) {
  let token = req.cookies.token;
  if (!token) {
    return res.status(404).json({
      message: "unauthorized access,token not found",
    });
  }

  let decoded = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
  req.user = decoded;
  next();
}

module.exports = authmiddleware;
