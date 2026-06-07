import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Comments from "./Comments";

const Post = ({
  user,
  post,
  handleLikePost,
  handleUnLikePost,
  openComments,
}) => {
  const navigate = useNavigate();
  const [showHeart, setShowHeart] = useState(false);

  function handleDoubleClick() {
    setShowHeart(true);
    if (!post.isLiked) {
      handleLikePost(post._id);
    }
    setTimeout(() => {
      setShowHeart(false);
    }, 800);
  }

  if (!user || !post) return null;

  return (
    <div className="post">
      <nav>
        <div
          className="user-details"
          onClick={() => navigate(`/otherProfile/${user._id}`)}
        >
          <div className="profile-img">
            <img
              src={
                user?.Profile_img
                  ? user.Profile_img
                  : `https://ui-avatars.com/api/?name=${user?.username || "User"}`
              }
              alt={user?.username}
            />
          </div>
          <div className="username">
            <span className="small1">{user?.username || "Unknown"}</span>
            {/* Optional: Add location or time here instead of "suggested" */}
            <span className="small2">Just now</span>
          </div>
        </div>
        <button className="more-options-btn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 10C3.9 10 3 10.9 3 12C3 13.1 3.9 14 5 14C6.1 14 7 13.1 7 12C7 10.9 6.1 10 5 10ZM19 10C17.9 10 17 10.9 17 12C17 13.1 17.9 14 19 14C20.1 14 21 13.1 21 12C21 10.9 20.1 10 19 10ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z" />
          </svg>
        </button>
      </nav>

      <div className="post-img" onDoubleClick={handleDoubleClick}>
        <img src={post.imgUrl} loading="lazy" alt="Post content" />

        {showHeart && (
          <div className="heart-overlay">
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        )}
      </div>

      <div className="icons">
        <div className="left-icons">
          <button
            className={`like-btn ${post.isLiked ? "liked" : ""}`}
            onClick={() =>
              post.isLiked ? handleUnLikePost(post._id) : handleLikePost(post._id)
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill={post.isLiked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={post.isLiked ? "0" : "2"}
            >
              <path d="M16.5 3C19.5376 3 22 5.5 22 9C22 16 14.5 20 12 21.5C9.5 20 2 16 2 9C2 5.5 4.5 3 7.5 3C9.35997 3 11 4 12 5C13 4 14.64 3 16.5 3Z" />
            </svg>
          </button>

          <button onClick={() => navigate(`/comments/posts/${post._id}`)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </button>

          <button>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>

        <div className="right-icons">
          <button>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="caption">
        <span className="likes-count">{post.likes?.length || 0} likes</span>
        <div className="caption-text">
          <span className="username" onClick={() => navigate(`/otherProfile/${user._id}`)}>
            {user?.username}
          </span>
          {post.caption}
        </div>
        <span
          className="view-comments"
          onClick={() => navigate(`/comments/posts/${post._id}`)}
        >
          View all comments
        </span>
      </div>
    </div>
  );
};

export default Post;
