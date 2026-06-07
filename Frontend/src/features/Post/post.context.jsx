import { createContext, useState } from "react";
export const PostContext = createContext();
export const PostContextProvider = ({ children }) => {
  const [post, setPost] = useState(null);
  const [feed, setFeed] = useState(null);
  const [loading, setLoading] = useState(false);
  const [Allreels, setAllReels] = useState([]);
  const [reelsLoading, setReelsLoading] = useState(false);
  const [reelLiked, setReelLiked] = useState([]);
  const [reelUnLiked, setReelUnLiked] = useState([]);
  const [OtherUserData, setOtherUserData] = useState(null);
  const [OtherUserPosts, setOtherUserPosts] = useState(null);
  const [Comment, setComment] = useState([]);
  const [GetComment, setGetComment] = useState([]);
  const [GetPost, setGetPost] = useState(null);
  const [feedLoading, setFeedLoading] = useState(false);

  return (
    <PostContext.Provider
      value={{
        post,
        setPost,
        feed,
        setFeed,
        loading,
        setLoading,
        Allreels,
        setAllReels,
        reelsLoading,
        setReelsLoading,
        reelLiked,
        setReelLiked,
        reelUnLiked,
        setReelUnLiked,
        OtherUserData,
        setOtherUserData,
        OtherUserPosts,
        setOtherUserPosts,
        Comment,
        GetComment,
        setGetComment,
        GetPost,
        setGetPost,
        feedLoading,
        setFeedLoading,
        setComment,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};
