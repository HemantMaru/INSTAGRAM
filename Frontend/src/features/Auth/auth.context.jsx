import { useState } from "react";
import { createContext } from "react";
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profileUser, setProfileUser] = useState(null);
  const [AllUser, setAllUser] = useState("");
  const [loading, setLoading] = useState(false);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [follow, setFollow] = useState("");
  const [unfollow, setUnfollow] = useState("");
  const [ProtectedLoading, setProtectedLoading] = useState(true);

  return (
    <AuthContext.Provider
      value={{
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
        setUnfollow,
        unfollow,
        profileUser,
        setProfileUser,
        ProtectedLoading,
        setProtectedLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
