import React, { useEffect } from "react";
import "../style/Reels.scss";
import ReelCard from "./ReelCard";
import { usepost } from "../Hooks/usepost";
import Menu from "../components/Menu";

const ReelsPage = () => {
  const {
    Allreels,
    handleGetReels,
    reelsLoading,
    handleLikeReels,
    handleUnLikeReels,
  } = usepost();
  const [likedMap, setLikedMap] = React.useState({});
  useEffect(() => {
    handleGetReels();
  }, []);

  if (reelsLoading) {
    return <div className="loading">Loading reels...</div>;
  }

  if (!Allreels || Allreels.length === 0) {
    return <div className="loading">No reels available</div>;
  }

  const toggleLike = (_id) => {
    setLikedMap((prev) => ({ ...prev, [_id]: !prev[_id] }));
  };

  return (
    <>
      <div className="MenuReelWrapper">
        <Menu />
        <div className="reels-page">
          {Allreels?.length > 0 &&
            Allreels.filter((r) => r && r._id).map((r) => (
              <div className="reel-container" key={r._id}>
                <ReelCard
                  reel={r}
                  liked={!!likedMap[r._id]}
                  onToggleLike={() => toggleLike(r._id)}
                  Allreels={Allreels}
                  handleLikeReels={handleLikeReels}
                  handleUnLikeReels={handleUnLikeReels}
                />
                <div className="action-bar">
                  <button
                    className={r.isLiked ? "like-btn liked" : "like-btn"}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (r.isLiked) {
                        handleUnLikeReels(r._id);
                      } else {
                        handleLikeReels(r._id);
                      }
                    }}
                  >
                    {r.isLiked ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M16.5 3C19.5376 3 22 5.5 22 9C22 16 14.5 20 12 21.5C9.5 20 2 16 2 9C2 5.5 4.5 3 7.5 3C9.35997 3 11 4 12 5C13 4 14.64 3 16.5 3Z"></path>
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        width="32"
                        height="32"
                      >
                        <path
                          d="M16.5 3c-1.74 0-3.41.81-4.5
          2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2
          8.5c0 3.78 3.4 6.86 8.55
          11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22
          8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.10-.1-.10C7.14
          14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5
          5c1.54 0 3.04.99 3.57
          2.36h1.87C13.46 5.99 14.96 5 16.5
          5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14
          5.74-7.9 10.05z"
                        />
                      </svg>
                    )}
                  </button>
                  <button
                    className="comment-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M10 3H14C18.4183 3 22 6.58172 22 11C22 15.4183 18.4183 19 14 19V22.5C9 20.5 2 17.5 2 11C2 6.58172 5.58172 3 10 3ZM12 17H14C17.3137 17 20 14.3137 20 11C20 7.68629 17.3137 5 14 5H10C6.68629 5 4 7.68629 4 11C4 14.61 6.46208 16.9656 12 19.4798V17Z"></path>
                    </svg>
                  </button>
                  <button
                    className="share-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19.4999 2.00098C20.0944 2.00063 20.6989 2.15072 21.2499 2.46875C22.924 3.43525 23.4977 5.57598 22.5312 7.25001L15.0311 20.2403C14.0646 21.9142 11.9238 22.488 10.2498 21.5215C9.41372 21.0387 8.85157 20.2605 8.61994 19.3975L7.1209 13.8028L15.8905 8.73927C16.3687 8.46311 16.5327 7.85126 16.2567 7.37306C15.9805 6.89505 15.3686 6.73096 14.8905 7.00685L6.12089 12.0713L2.02515 7.97462C0.658428 6.60771 0.658787 4.39204 2.02515 3.02539C2.65731 2.39319 3.53383 2.00021 4.49978 2L19.4999 2.00098Z"></path>
                    </svg>
                  </button>
                  <button
                    className="save-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default ReelsPage;
