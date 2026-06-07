import React from "react";
import "../style/No.scss";

const No = () => {
  const suggestions = [
    {
      id: 1,
      name: "Shreyasi Shrivastava",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      follow: "Followed by somayagangotiy",
    },
    {
      id: 2,
      name: "Nikki..",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
      follow: "Followed by virendra_dod_14",
    },
    {
      id: 3,
      name: "Jit Rathore",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      follow: "Followed by piyush_mp11",
    },
    {
      id: 4,
      name: "vikash gupta",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
      follow: "Followed by vaishnav_56.in",
    },
    {
      id: 5,
      name: "_Rishabhdod_25",
      img: "https://randomuser.me/api/portraits/men/12.jpg",
      follow: "Followed by amit_kalota",
    },
  ];

  return (
    <div className="no">
      <div className="suggestion-sidebar">
        {/* Profile */}
        <div className="profile-top">
          <img src="https://randomuser.me/api/portraits/men/50.jpg" alt="" />
          <div className="profile-info">
            <h4>hemantkumawat213</h4>
            <p>Hemant Kumawat</p>
          </div>
          <span className="switch">Switch</span>
        </div>

        {/* Suggested */}
        <div className="suggest-header">
          <span>Suggested for you</span>
          <span className="see-all">See all</span>
        </div>

        {/* Suggestions List */}
        {suggestions.map((user) => (
          <div key={user.id} className="suggest-user">
            <img src={user.img} alt="" />

            <div className="user-info">
              <h5>{user.name}</h5>
              <p>{user.follow}</p>
            </div>

            <button>Follow</button>
          </div>
        ))}

        {/* Footer */}
        <div className="footer-links">
          <p>
            About · Help · Press · API · Jobs · Privacy · Terms · Locations ·
            Language · Meta Verified
          </p>
          <span>© 2026 INSTAGRAM FROM META</span>
        </div>
      </div>
    </div>
  );
};

export default No;
