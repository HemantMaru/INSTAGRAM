let express = require("express");
let cookie = require("cookie-parser");
let cors = require("cors");
let authroutes = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes");
const followrouter = require("./routes/follow.routes");
const likerouter = require("./routes/like.routes");
const reelRouter = require("./routes/reels.routes");
const reelLikeRouter = require("./routes/reellike.routes");
const CommentRouter = require("../src/routes/Comment.routes");
let app = express();
app.use(express.json());
app.use(cookie());
app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  }),
);
app.use("/api/auth", authroutes);
app.use("/api/posts", postRouter);
app.use("/api/auth", followrouter);
app.use("/api", likerouter);
app.use("/api/", reelRouter);
app.use("/api/", reelLikeRouter);
app.use("/api/comment", CommentRouter);

module.exports = app;
