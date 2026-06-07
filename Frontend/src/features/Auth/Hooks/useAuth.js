import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { AuthProvider } from "../auth.context";
import {
  login,
  register,
  getme,
  UserProfile,
  getAllUsers,
  getFollowers,
  getFollow,
  getUnFollow,
} from "../services/auth.api";
export const useAuth = () => {
  const context = useContext(AuthContext);
  const {
    user,
    setUser,
    loading,
    setLoading,
    AllUser,
    setAllUser,
    followers,
    setFollowers,
    following,
    setFollowing,
    follow,
    setFollow,
    unfollow,
    setUnfollow,
    profileUser,
    setProfileUser,
    setProtectedLoading,
    ProtectedLoading,
  } = context;

  const handleLogin = async (username, password) => {
    setProtectedLoading(true);
    const response = await login(username, password);
    setUser(response.user);
    setProtectedLoading(false);
  };

  const handleRegister = async (username, email, password) => {
    setProtectedLoading(true);
    const response = await register(username, email, password);
    setUser(response.user);
    setProtectedLoading(false);
  };

  const handleUserProfile = async (ProfileImage, bio) => {
    setLoading(true);
    const response = await UserProfile(ProfileImage, bio);
    setUser(response.user);
    setLoading(false);
  };

  const handleGetProfile = async () => {
    try {
      setProtectedLoading(true);

      const response = await getme();

      setUser(response.user);
      setProfileUser(response.user);
    } catch (error) {
      console.log("User not logged in");
      setProfileUser(null);
    } finally {
      setProtectedLoading(false);
    }
  };

  const handleGetAllUsers = async () => {
    setLoading(true);
    const response = await getAllUsers();

    setAllUser(response.alluser);
    setLoading(false);
  };

  const handleFollowers = async () => {
    setLoading(true);
    const response = await getFollowers();

    setFollowers(response.followers);
    setFollowing(response.following);
    setLoading(false);
  };

  const handleFollow = async (FollowUsername) => {
    // Optimistic UI update could be done here if we had a following list in context
    // For now, we'll just ensure it feels fast
    try {
      await getFollow(FollowUsername);
      await handleFollowers(); // Refresh stats
    } catch (err) {
      console.error(err);
    }
  };

  const handleUnFollow = async (unFollowUsername) => {
    try {
      await getUnFollow(unFollowUsername);
      await handleFollowers(); // Refresh stats
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    handleGetProfile();
    // handleGetAllUsers();
  }, []);

  return {
    user,
    loading,
    AllUser,
    followers,
    following,
    follow,
    unfollow,
    handleLogin,
    handleRegister,
    handleUserProfile,
    handleGetAllUsers,
    handleFollowers,
    handleFollow,
    handleUnFollow,
    profileUser,
    handleGetProfile,
    ProtectedLoading,
  };
};
