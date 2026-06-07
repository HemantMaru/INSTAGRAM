import React from "react";
import "../style/AllUser.scss";
import User from "../components/User";
import { useAuth } from "../Hooks/useAuth";
import { useEffect } from "react";
import Follow from "../components/Follow";
import UnFollow from "../components/UnFollow";
import Menu from "../../Post/components/Menu";

const UserProfile = () => {
  const {
    AllUser,
    handleGetAllUsers,
    handleFollowers,
    followers,
    following,
    handleFollow,
    handleUnFollow,
    follow,
    unfollow,
  } = useAuth();

  useEffect(() => {
    // Fetch all users from the backend and set it in the context
    handleGetAllUsers();
    handleFollowers();
    handleFollow();
    handleUnFollow();
  }, []);

  return (
    <div className="MenuUser">
      <Menu />{" "}
      <div className="allUsers">
        <User
          suggestion={AllUser}
          follow={follow}
          unfollow={unfollow}
          handleFollow={handleFollow}
          handleUnFollow={handleUnFollow}
        />
        <Follow
          suggestion={followers}
          follow={follow}
          unfollow={unfollow}
          handleFollow={handleFollow}
          handleUnFollow={handleUnFollow}
        />
        <UnFollow
          suggestion={following}
          follow={follow}
          unfollow={unfollow}
          handleFollow={handleFollow}
          handleUnFollow={handleUnFollow}
        />
        {/* <User suggestion={AllUser} />
      <User suggestion={AllUser} /> */}
      </div>
    </div>
  );
};

export default UserProfile;
