import React from "react";
import "../style/Menu.scss";
import "remixicon/fonts/remixicon.css";
import { Link } from "react-router-dom";
const Menu = () => {
  return (
    <div className="menu">
      <div className="parentSidebar">
        <div className="sidebar">
          <Link to="/">
            <i className="ri-instagram-line"></i>
          </Link>

          <Link to="/feed" className="menu-item">
            <i className="ri-home-4-line"></i>
            <span className="text">Home</span>
          </Link>

          <Link to="/reels" className="menu-item">
            <i className="ri-video-line"></i>
            <span className="text">Reels</span>
          </Link>

          <Link to="/all-user" className="menu-item">
            <i className="ri-send-ins-fill"></i>
            <span className="text">Messages</span>
          </Link>

          <Link to="/create-reel" className="menu-item">
            <i className="ri-search-line"></i>
            <span className="text">Search</span>
          </Link>

          <Link to="/profile-update" className="menu-item">
            <i className="ri-compass-discover-line"></i>
            <span className="text">Explore</span>
          </Link>

          <Link to="/notifications" className="menu-item">
            <i className="ri-heart-3-line"></i>
            <span className="text">Notifications</span>
          </Link>

          <Link to="/create-post" className="menu-item">
            <i className="ri-add-large-fill"></i>
            <span className="text">Create</span>
          </Link>

          <Link to="/user-profile" className="menu-item">
            <i className="ri-user-line"></i>
            <span className="text">Profile</span>
          </Link>

          <Link to="/feed" className="menu-item">
            <i className="ri-menu-line"></i>
            <span className="text">More</span>
          </Link>

          <Link to="/meta" className="menu-item">
            <i className="ri-meta-fill"></i>
            <span className="text">Also from Meta</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Menu;
