import React, { useEffect } from "react";
import "../style/UserProfile.scss";
import { usepost } from "../Hooks/usepost";
import { useNavigate } from "react-router";
import { useAuth } from "../../Auth/Hooks/useAuth";
import Menu from "../components/Menu";
// Icons can be imported from react-icons if you have it installed
// import { BsGrid3X3, BsPersonSquare } from 'react-icons/bs';

const UserProfile = () => {
  // Dummy data to match the image
  const navigate = useNavigate();
  const { handleGetUserPost, post, loading } = usepost();

  const { handleGetProfile, profileUser } = useAuth();
  useEffect(() => {
    handleGetUserPost();
    handleGetProfile();
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  // if (!post || post.length === 0) {
  //   return (
  //     <main>
  //       <h2>No posts yet</h2>
  //     </main>
  //   );
  // }
  console.log(post);

  // const posts = new Array(9).fill(
  //   "https://images.unsplash.com/photo-1769117438397-ba08341b7d60?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D",
  // );

  return (
    <div className="MenuProfile">
      <Menu />
      <div className="user-profile-container">
        {/* Top Navigation Bar */}
        <header className="profile-nav">
          <span
            className="back-arrow"
            onClick={function () {
              navigate("/feed");
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z"></path>
            </svg>
          </span>
          <h2 className="username">{profileUser?.username}</h2>
          <span className="more-options">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z"></path>
            </svg>
          </span>
        </header>

        {/* Profile Header Section */}
        <section className="profile-header">
          <div className="profile-pic-container">
            <img src={profileUser?.Profile_img} className="profile-avatar" />
          </div>

          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-count">{post?.length || 0}</span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat-item">
              <span className="stat-count">12.1K</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat-item">
              <span className="stat-count">712</span>
              <span className="stat-label">Following</span>
            </div>
          </div>
        </section>

        {/* Bio Section */}
        <section className="profile-bio">
          <h3 className="display-name">{profileUser?.username}</h3>
          <p className="occupation">{profileUser?.Bio}</p>
          {/* <p className="followed-by">
          Followed by <strong>analoglab</strong> and <strong>photosbyen</strong>
        </p>
        <p className="links">
          littlelemon.com <span>and 2 other links</span>
        </p> */}
        </section>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button
            className="btn btn-follow"
            onClick={function () {
              navigate("/profile-update");
            }}
          >
            Edit Profile
          </button>
          {/* <button className="btn btn-message">Message</button> */}
          <button className="btn btn-suggest">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14 14.252V16.3414C13.3744 16.1203 12.7013 16 12 16C8.68629 16 6 18.6863 6 22H4C4 17.5817 7.58172 14 12 14C12.6906 14 13.3608 14.0875 14 14.252ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11ZM18 17V14H20V17H23V19H20V22H18V19H15V17H18Z"></path>
            </svg>
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="tab-switcher">
          <div className="tab active">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14 10V14H10V10H14ZM16 10H21V14H16V10ZM14 21H10V16H14V21ZM16 21V16H21V20C21 20.5523 20.5523 21 20 21H16ZM14 3V8H10V3H14ZM16 3H20C20.5523 3 21 3.44772 21 4V8H16V3ZM8 10V14H3V10H8ZM8 21H4C3.44772 21 3 20.5523 3 20V16H8V21ZM8 3V8H3V4C3 3.44772 3.44772 3 4 3H8Z"></path>
            </svg>
          </div>
          <div className="tab">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12.001 9C10.3436 9 9.00098 10.3431 9.00098 12C9.00098 13.6573 10.3441 15 12.001 15C13.6583 15 15.001 13.6569 15.001 12C15.001 10.3427 13.6579 9 12.001 9ZM12.001 7C14.7614 7 17.001 9.2371 17.001 12C17.001 14.7605 14.7639 17 12.001 17C9.24051 17 7.00098 14.7629 7.00098 12C7.00098 9.23953 9.23808 7 12.001 7ZM18.501 6.74915C18.501 7.43926 17.9402 7.99917 17.251 7.99917C16.5609 7.99917 16.001 7.4384 16.001 6.74915C16.001 6.0599 16.5617 5.5 17.251 5.5C17.9393 5.49913 18.501 6.0599 18.501 6.74915ZM12.001 4C9.5265 4 9.12318 4.00655 7.97227 4.0578C7.18815 4.09461 6.66253 4.20007 6.17416 4.38967C5.74016 4.55799 5.42709 4.75898 5.09352 5.09255C4.75867 5.4274 4.55804 5.73963 4.3904 6.17383C4.20036 6.66332 4.09493 7.18811 4.05878 7.97115C4.00703 9.0752 4.00098 9.46105 4.00098 12C4.00098 14.4745 4.00753 14.8778 4.05877 16.0286C4.0956 16.8124 4.2012 17.3388 4.39034 17.826C4.5591 18.2606 4.7605 18.5744 5.09246 18.9064C5.42863 19.2421 5.74179 19.4434 6.17187 19.6094C6.66619 19.8005 7.19148 19.9061 7.97212 19.9422C9.07618 19.9939 9.46203 20 12.001 20C14.4755 20 14.8788 19.9934 16.0296 19.9422C16.8117 19.9055 17.3385 19.7996 17.827 19.6106C18.2604 19.4423 18.5752 19.2402 18.9074 18.9085C19.2436 18.5718 19.4445 18.2594 19.6107 17.8283C19.8013 17.3358 19.9071 16.8098 19.9432 16.0289C19.9949 14.9248 20.001 14.5389 20.001 12C20.001 9.52552 19.9944 9.12221 19.9432 7.97137C19.9064 7.18906 19.8005 6.66149 19.6113 6.17318C19.4434 5.74038 19.2417 5.42635 18.9084 5.09255C18.573 4.75715 18.2616 4.55693 17.8271 4.38942C17.338 4.19954 16.8124 4.09396 16.0298 4.05781C14.9258 4.00605 14.5399 4 12.001 4ZM12.001 2C14.7176 2 15.0568 2.01 16.1235 2.06C17.1876 2.10917 17.9135 2.2775 18.551 2.525C19.2101 2.77917 19.7668 3.1225 20.3226 3.67833C20.8776 4.23417 21.221 4.7925 21.476 5.45C21.7226 6.08667 21.891 6.81333 21.941 7.8775C21.9885 8.94417 22.001 9.28333 22.001 12C22.001 14.7167 21.991 15.0558 21.941 16.1225C21.8918 17.1867 21.7226 17.9125 21.476 18.55C21.2218 19.2092 20.8776 19.7658 20.3226 20.3217C19.7668 20.8767 19.2076 21.22 18.551 21.475C17.9135 21.7217 17.1876 21.89 16.1235 21.94C15.0568 21.9875 14.7176 22 12.001 22C9.28431 22 8.94514 21.99 7.87848 21.94C6.81431 21.8908 6.08931 21.7217 5.45098 21.475C4.79264 21.2208 4.23514 20.8767 3.67931 20.3217C3.12348 19.7658 2.78098 19.2067 2.52598 18.55C2.27848 17.9125 2.11098 17.1867 2.06098 16.1225C2.01348 15.0558 2.00098 14.7167 2.00098 12C2.00098 9.28333 2.01098 8.94417 2.06098 7.8775C2.11014 6.8125 2.27848 6.0875 2.52598 5.45C2.78014 4.79167 3.12348 4.23417 3.67931 3.67833C4.23514 3.1225 4.79348 2.78 5.45098 2.525C6.08848 2.2775 6.81348 2.11 7.87848 2.06C8.94514 2.0125 9.28431 2 12.001 2Z"></path>
            </svg>
          </div>
        </div>

        {/* Image Grid */}
        {/* <div className="image-grid">
        {post.map((post, index) => (
          <div key={index} className="grid-item">
            <div className="image">
              {" "}
              <img src={post.imgUrl} alt={`post-${index}`} />
            </div>
          </div>
        ))}
      </div> */}

        <div className="image-grid">
          {post && post.length > 0 ? (
            post.map((p) => (
              <div key={p._id} className="grid-item">
                <div className="image">
                  <img src={p.imgUrl} alt="post" />
                </div>
                <div className="grid-overlay">
                  <div className="overlay-stat">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16.5 3C19.5376 3 22 5.5 22 9C22 16 14.5 20 12 21.5C9.5 20 2 16 2 9C2 5.5 4.5 3 7.5 3C9.35997 3 11 4 12 5C13 4 14.64 3 16.5 3Z" />
                    </svg>
                    <span>{p.likes?.length || 0}</span>
                  </div>
                  <div className="overlay-stat">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M10 3H14C18.4183 3 22 6.58172 22 11C22 15.4183 18.4183 19 14 19V22.5C9 20.5 2 17.5 2 11C2 6.58172 5.58172 3 10 3Z" />
                    </svg>
                    <span>{p.comments?.length || 0}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ gridColumn: "1 / -1", padding: "4rem", textAlign: "center" }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ width: "64px", height: "64px", margin: "0 auto", color: "#666" }}>
                <path d="M3 4H21V20H3V4Z" />
                <circle cx="8" cy="8" r="2" />
                <path d="M21 13L15 7L5 17" />
              </svg>
              <h2 style={{ fontSize: "1.5rem", marginTop: "1rem", color: "#fff" }}>No Posts Yet</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
