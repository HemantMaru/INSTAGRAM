import { createBrowserRouter } from "react-router";
import Login from "./Features/Auth/Pages/Login";
import Register from "./Features/Auth/Pages/Register";
import Feed from "./features/Post/pages/Feed";
import CreatePost from "./features/Post/pages/CreatePost";
import UserProfile from "./features/Post/pages/UserProfile";
import ProfileUpdate from "./features/Auth/pages/ProfileUpdate";
import AllUser from "./features/Auth/pages/AllUser";
import ReelsPage from "./features/Post/pages/ReelsPage";
import ReelPost from "./features/Post/pages/ReelPost";
import OtherProfile from "./features/Post/pages/OtherProfile";
import Comments from "./features/Auth/components/Comments";
import Protected from "./features/Auth/components/Protected";
import Home from "./features/Auth/pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },

  {
    path: "/login",
    element: <Login />,
  },

  {
    path: "/register",
    element: <Register />,
  },

  {
    path: "/feed",
    element: (
      <Protected>
        <Feed />
      </Protected>
    ),
  },
  {
    path: "/create-post",
    element: <CreatePost />,
  },

  {
    path: "/User-Profile",
    element: <UserProfile />,
  },
  {
    path: "/profile-update",
    element: <ProfileUpdate />,
  },
  {
    path: "/all-user",
    element: <AllUser />,
  },
  {
    path: "/reels",
    element: <ReelsPage />,
  },
  {
    path: "/create-reel",
    element: <ReelPost />,
  },
  {
    path: "/otherProfile/:userId",
    element: <OtherProfile />,
  },
  {
    path: "/comments/:type/:postId",
    element: <Comments />,
  },

  // /User-Profile
]);
