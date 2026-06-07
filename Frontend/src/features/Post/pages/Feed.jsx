import Post from "../../Auth/components/Post";
import "../style/Feed.scss";
import React, { useEffect } from "react";
import { usepost } from "../Hooks/usepost";
import { useNavigate, Link } from "react-router-dom";
import Story from "../components/Story";
import Menu from "../components/Menu";
import No from "../components/No";
import FeedBottom from "../components/FeedBottom";
import User from "../../Auth/components/User";
import UnFollow from "../../Auth/components/UnFollow";

const Feed = () => {
  const navigate = useNavigate();

  const { handleGetFeed, feedLoading, feed, handleLikePost, handleUnLikePost } =
    usepost();

  useEffect(() => {
    handleGetFeed();
  }, []);

  if (feedLoading) {
    return (
      <main className="feed-page-wrapper">
        <h1>Loading...</h1>
      </main>
    );
  }

  if (!feed || feed.length === 0) {
    return (
      <main>
        <h1>No posts available</h1>
      </main>
    );
  }

  return (
    <main className="feed-page-wrapper">
      <Menu />
      
      <div className="feed-main-content">
        <div className="feedContainer">
          <Story />
          <div className="feed">
            <div className="posts">
              {feedLoading ? (
                <div className="post-skeleton">
                  <nav>
                    <div className="profile-img"></div>
                    <div className="username"></div>
                  </nav>
                  <div className="post-img"></div>
                </div>
              ) : (
                feed?.map((post) => (
                  <Post
                    key={post._id}
                    user={post.user}
                    post={post}
                    handleLikePost={handleLikePost}
                    handleUnLikePost={handleUnLikePost}
                  />
                ))
              )}
            </div>

            <FeedBottom />
          </div>
        </div>
        
        <div className="sidebar-right">
          <No />
        </div>
      </div>
    </main>
  );
};

export default Feed;
