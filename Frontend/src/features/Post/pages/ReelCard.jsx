import React, { useRef, useState, useEffect } from "react";
import "../style/Reels.scss";
import { useNavigate } from "react-router-dom";

const ReelCard = ({ reel }) => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = false;
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      },
      { threshold: 0.6 },
    );

    observer.observe(video);

    return () => {
      observer.unobserve(video);
      observer.disconnect();
    };
  }, []);
  const togglePlay = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = false;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPaused(false);
    } else {
      videoRef.current.pause();
      setPaused(true);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    setMuted((m) => !m);
  };

  return (
    <div className="reel-card" onClick={togglePlay}>
      <div className="nav-reels">
        <h2>Reels</h2>
        <button
          className="nav-btn"
          onClick={(e) => {
            e.stopPropagation();
            navigate("/create-reel");
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M11 11.0001L11 2.0005L13 2.00049L13 11.0001L22.0001 10.9999L22.0002 12.9999L13 13.0001L13.0001 22L11.0001 22L11.0001 13.0001L2.00004 13.0003L2 11.0003L11 11.0001Z"></path>
          </svg>
        </button>
      </div>
      <video
        ref={videoRef}
        src={reel?.videoUrl}
        loop
        muted={muted}
        className="reel-video"
        playsInline
      />
      
      {/* Gradient Overlays for better text readability */}
      <div className="reel-overlay-top"></div>
      <div className="reel-overlay-bottom"></div>

      <div className="reel-overlay">
        <div
          className="reelUserInfo"
          onClick={(e) => {
            e.stopPropagation();
            if (reel?.user?._id) {
              navigate(`/otherProfile/${reel.user._id}`);
            }
          }}
        >
          <div className="ProfImg">
            <img
              src={
                reel.user?.Profile_img
                  ? reel.user.Profile_img
                  : `https://ui-avatars.com/api/?name=${reel.user?.username}&background=random`
              }
              alt={`${reel.user?.username}'s profile image`}
              className="profile-avatar"
            />
          </div>
          <div className="reel-info">
            <span
              onClick={(e) => {
                e.stopPropagation();
                navigate("/feed");
              }}
              className="username"
            >
              @{reel.user?.username}
            </span>
            <p className="caption">{reel.caption}</p>
          </div>
        </div>
        <button className="mute-btn" onClick={toggleMute}>
          {muted ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M13 7.22056L9.60282 10.0001H6V14.0001H9.60282L13 16.7796V7.22056ZM8.88889 16.0001H5C4.44772 16.0001 4 15.5524 4 15.0001V9.00007C4 8.44778 4.44772 8.00007 5 8.00007H8.88889L14.1834 3.66821C14.3971 3.49335 14.7121 3.52485 14.887 3.73857C14.9601 3.8279 15 3.93977 15 4.05519V19.9449C15 20.2211 14.7761 20.4449 14.5 20.4449C14.3846 20.4449 14.2727 20.405 14.1834 20.3319L8.88889 16.0001ZM18.8631 16.5911L17.4411 15.1691C18.3892 14.4376 19 13.2902 19 12.0001C19 10.5697 18.2493 9.31476 17.1203 8.60766L18.5589 7.16906C20.0396 8.26166 21 10.0187 21 12.0001C21 13.8422 20.1698 15.4905 18.8631 16.5911Z"></path>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M6.60282 10.0001L10 7.22056V16.7796L6.60282 14.0001H3V10.0001H6.60282ZM2 16.0001H5.88889L11.1834 20.3319C11.2727 20.405 11.3846 20.4449 11.5 20.4449C11.7761 20.4449 12 20.2211 12 19.9449V4.05519C12 3.93977 11.9601 3.8279 11.887 3.73857C11.7121 3.52485 11.3971 3.49335 11.1834 3.66821L5.88889 8.00007H2C1.44772 8.00007 1 8.44778 1 9.00007V15.0001C1 15.5524 1.44772 16.0001 2 16.0001ZM23 12C23 15.292 21.5539 18.2463 19.2622 20.2622L17.8445 18.8444C19.7758 17.1937 21 14.7398 21 12C21 9.26016 19.7758 6.80629 17.8445 5.15557L19.2622 3.73779C21.5539 5.75368 23 8.70795 23 12ZM18 12C18 10.0883 17.106 8.38548 15.7133 7.28673L14.2842 8.71584C15.3213 9.43855 16 10.64 16 12C16 13.36 15.3213 14.5614 14.2842 15.2841L15.7133 16.7132C17.106 15.6145 18 13.9116 18 12Z"></path>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default ReelCard;
