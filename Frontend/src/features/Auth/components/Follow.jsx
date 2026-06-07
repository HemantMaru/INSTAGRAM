import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const Follow = ({ suggestion, handleFollow, handleUnFollow }) => {
  const [followState, setFollowState] = useState({});
  const isFollowingUser = (username) => {
    return suggestion.following?.some((user) => user.username === username);
  };

  // console.log(followState);

  return (
    <div>
      <div className="allUsers">
        <div className="user-profile">
          <div className="user-profile__header">
            <h2 className="user-profile__title">Follower-Users</h2>
            <a href="#" className="user-profile__see-all">
              See All
            </a>
          </div>
          <ul className="user-profile__list">
            {suggestion &&
              suggestion.map((user, idx) => (
                <li key={idx} className="user-profile__item">
                  <img
                    src={user.Profile_img}
                    alt={user.username}
                    className="user-profile__avatar"
                  />
                  <div className="user-profile__info">
                    <span className="user-profile__name">{user.username}</span>
                    <span className="user-profile__subtext">
                      Followed by someone +{""}
                    </span>
                  </div>
                  {/* <button
                    className="user-profile__follow-btn"
                    onClick={() =>
                      setFollowState((prev) => ({
                        [user._id]: !prev[user._id],
                      }))
                    }
                  >
                    {followState[user._id] ? "Unfollow" : "Follow"}
                  </button> */}

                  <button
                    className="user-profile__follow-btn"
                    onClick={() => handleUnFollow(user.username)}
                  >
                    Unfollow
                  </button>

                  <button
                    className="user-profile__follow-btn"
                    onClick={() => handleFollow(user.username)}
                  >
                    Follow
                  </button>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Follow;
