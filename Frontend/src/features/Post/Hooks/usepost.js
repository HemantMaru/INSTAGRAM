import { useContext } from "react";
import { PostContext } from "../post.context";
import {
  getFeed,
  getUserPost,
  likePost,
  unLikePost,
  likeReels,
  unLikeReels,
  getReels,
  CreateReel,
  getProfileDetails,
  CreateComment,
  GetsComment,
  getPostDetails,
} from "../services/post.api";
import { CreatePost } from "../services/post.api";
import { useEffect } from "react";
export const usepost = () => {
  const context = useContext(PostContext);

  const {
    loading,
    setLoading,
    post,
    setPost,
    feed,
    setFeed,
    Allreels,
    setAllReels,
    reelsLoading,
    setReelsLoading,
    reelLiked,
    Comment,
    setGetComment,
    GetComment,
    setComment,
    setReelLiked,
    reelUnLiked,
    setReelUnLiked,
    OtherUserData,
    setOtherUserData,
    OtherUserPosts,
    setOtherUserPosts,
    GetPost,
    feedLoading,
    setFeedLoading,
    setGetPost,
  } = context;

  async function handleGetFeed() {
    setFeedLoading(true);
    const response = await getFeed();

    setFeed(response.post.reverse());
    setFeedLoading(false);
  }

  // async function handleGetFeed() {
  //   try {
  //     setLoading(true);
  //     const response = await getFeed();
  //     setFeed(response.post.reverse());
  //   } catch (err) {
  //     console.log(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // }

  async function handleGetReels() {
    setReelsLoading(true);
    const response = await getReels();

    setAllReels(response.reels);
    setReelsLoading(false);
  }

  async function handleGetUserPost() {
    setLoading(true);
    const response = await getUserPost();

    setPost(response.posts);
    setLoading(false);
  }

  async function handleCreatePost(postImage, caption) {
    setLoading(true);
    const response = await CreatePost(postImage, caption);
    if (response?.reel?._id) {
      setAllReels((prev) => [response.reel, ...prev]);
    }
    setLoading(false);
  }

  async function handleCreateReel(reelImage, caption) {
    setLoading(true);
    const response = await CreateReel(reelImage, caption);

    setAllReels([response.reel, ...Allreels]);
    setLoading(false);
  }

  async function handleGetProfileDetails(userId) {
    setLoading(true);
    const response = await getProfileDetails(userId);
    setOtherUserData(response.user);
    setOtherUserPosts(response.posts);
    console.log(response.posts);
    console.log(response.user);
    setLoading(false);
  }

  async function handleGetPostDetails(postId) {
    setLoading(true);
    const response = await getPostDetails(postId);
    setGetPost(response.posts);
    setLoading(false);
  }

  async function handleLikePost(postId) {
    // Optimistic Update
    setFeed(prevFeed => 
      prevFeed.map(p => 
        p._id === postId ? { ...p, isLiked: true, likes: [...(p.likes || []), { user: user?._id }] } : p
      )
    );
    
    try {
      await likePost(postId);
      // Optional: handleGetFeed() if you want to sync with server exactly, 
      // but usually optimistic is enough until next refresh.
    } catch (err) {
      // Revert on error
      handleGetFeed();
    }
  }

  async function handleUnLikePost(postId) {
    // Optimistic Update
    setFeed(prevFeed => 
      prevFeed.map(p => 
        p._id === postId ? { ...p, isLiked: false, likes: (p.likes || []).filter(l => l.user !== user?._id) } : p
      )
    );

    try {
      await unLikePost(postId);
    } catch (err) {
      // Revert on error
      handleGetFeed();
    }
  }

  async function handleLikeReels(reelId) {
    const response = await likeReels(reelId);
    handleGetReels();
    // setReelLiked(response.reelLiked);
  }

  async function handleUnLikeReels(reelId) {
    const response = await unLikeReels(reelId);
    handleGetReels();
    // setReelUnLiked(response.reelUnLiked);
  }

  async function handleCreateComment(ContentType, ContentId, Text) {
    setLoading(true);
    const response = await CreateComment(ContentType, ContentId, Text);
    setComment(response.comment);
    console.log(response);
    handleGetComment(ContentType, ContentId);
    setLoading(false);
  }

  async function handleGetComment(ContentType, ContentId) {
    setLoading(true);
    const response = await GetsComment(ContentType, ContentId);
    setGetComment(response.comments);
    setLoading(false);
  }

  useEffect(() => {
    handleGetFeed();
    handleGetReels();
  }, []);

  return {
    loading,
    handleGetFeed,
    feed,
    post,
    handleCreatePost,
    handleLikePost,
    handleUnLikePost,
    handleGetUserPost,
    Allreels,
    handleGetReels,
    reelsLoading,
    handleLikeReels,
    handleUnLikeReels,
    reelLiked,
    reelUnLiked,
    handleCreateReel,
    OtherUserData,
    OtherUserPosts,
    handleGetProfileDetails,
    handleCreateComment,
    Comment,
    handleGetComment,
    GetComment,
    handleGetPostDetails,
    GetPost,
    feedLoading,
  };
};
