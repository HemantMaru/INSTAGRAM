import React, { useEffect, useState } from "react";
import "../style/comments.scss";
import Commentpart from "./Commentpart";
import { usepost } from "../../Post/Hooks/usepost";
import { useNavigate, useParams } from "react-router";

const Comments = () => {
  const { type, postId } = useParams();
  const [CommentState, setCommentState] = useState("");
  const navigate = useNavigate();

  const {
    handleCreateComment,
    handleGetComment,
    Comment,
    GetComment,
    GetPost,
    handleGetPostDetails,
  } = usepost();

  useEffect(() => {
    handleGetComment(type, postId);
    handleGetPostDetails(postId);
  }, [type, postId]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!CommentState.trim()) return;
    handleCreateComment(type, postId, CommentState);
    setCommentState("");
  }

  return (
    <div className="CommentBackground">
      <div className="commentParent">
        {/* Left Side: Post Image (Desktop Only) */}
        <div className="commentPost">
          {GetPost?.imgUrl ? (
            <img src={GetPost.imgUrl} alt="Post content" />
          ) : (
            <div className="comment-skeleton">
              <div className="content">
                <div className="line" style={{ height: "100%", width: "100%" }}></div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Comments Interface */}
        <div className="commentBox">
          {/* Header Navigation */}
          <nav>
            <div className="navchild">
              <div
                className="profilePic"
                onClick={() => navigate(`/otherProfile/${GetPost?.user?._id}`)}
              >
                <img
                  src={
                    GetPost?.user?.Profile_img ||
                    `https://ui-avatars.com/api/?name=${GetPost?.user?.username || "User"}`
                  }
                  alt={GetPost?.user?.username}
                />
              </div>
              <h4 onClick={() => navigate(`/otherProfile/${GetPost?.user?._id}`)}>
                {GetPost?.user?.username || "Loading..."}
              </h4>
              <button className="follow">Follow</button>
            </div>
            <button className="dot">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 10C3.9 10 3 10.9 3 12C3 13.1 3.9 14 5 14C6.1 14 7 13.1 7 12C7 10.9 6.1 10 5 10ZM19 10C17.9 10 17 10.9 17 12C17 13.1 17.9 14 19 14C20.1 14 21 13.1 21 12C21 10.9 20.1 10 19 10ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z"></path>
              </svg>
            </button>
          </nav>

          {/* Comments List */}
          <div className="maincontainer">
            {/* Post Caption as first comment */}
            {GetPost?.caption && (
              <div className="commentContainer">
                <div className="commentAvatar">
                  <img
                    src={
                      GetPost?.user?.Profile_img ||
                      `https://ui-avatars.com/api/?name=${GetPost?.user?.username || "User"}`
                    }
                    alt={GetPost?.user?.username}
                  />
                </div>
                <div className="commentContent">
                  <div className="commentHeader">
                    <h5 className="commentUser">{GetPost?.user?.username}</h5>
                    <span className="commentTime">Just now</span>
                  </div>
                  <p className="commentText">{GetPost.caption}</p>
                </div>
              </div>
            )}

            {/* User Comments */}
            {GetComment?.length > 0 ? (
              GetComment.map((comment) => (
                <Commentpart key={comment._id} comment={comment} />
              ))
            ) : (
              <div style={{ textAlign: "center", marginTop: "2rem", color: "#666" }}>
                No comments yet. Be the first to comment!
              </div>
            )}
          </div>

          {/* Comment Input Section */}
          <div className="commentInputContainer">
            <div className="inputAvatar">
              <img
                src={`https://ui-avatars.com/api/?name=You`}
                alt="Your avatar"
              />
            </div>
            <form className="inputWrapper" onSubmit={handleSubmit}>
              <input
                type="text"
                value={CommentState}
                onChange={(e) => setCommentState(e.target.value)}
                placeholder="Add a comment..."
                autoComplete="off"
              />
              <button
                type="submit"
                className="sendBtn"
                disabled={!CommentState.trim()}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M1.94619 9.31543C1.42365 9.14125 1.41953 8.86022 1.95694 8.68108L21.0431 2.31901C21.5716 2.14285 21.8747 2.43866 21.7266 2.95694L15.4633 22.0432C15.3022 22.5806 15.0116 22.5702 14.8483 22.0432L11.5 13.5L3.5 10.5L1.94619 9.31543ZM4.05381 9.81543L11.5 12.5L14.5 20.5L19.5 4.5L4.05381 9.81543Z"></path>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Close Button */}
      <button
        className="cancelComment"
        onClick={() => navigate(-1)}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"></path>
        </svg>
      </button>
    </div>
  );
};

export default Comments;
