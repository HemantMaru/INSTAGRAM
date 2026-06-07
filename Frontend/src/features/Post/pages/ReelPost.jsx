// import React, { useRef, useState } from "react";
// import "../style/CreatePost.scss";
// import { usepost } from "../Hooks/usepost";
// import { useNavigate } from "react-router";
// import "../style/CreateReel.scss";

// const ReelPost = () => {
//   const { handleCreateReel, loading } = usepost();
//   const [caption, setCaption] = useState("");
//   const PostImageFile = useRef(null);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const file = PostImageFile.current.files[0];
//     await handleCreateReel(file, caption);
//     console.log("heelo");
//     navigate("/reels");
//   };
//   console.log(handleCreateReel);

//   if (loading) {
//     return (
//       <main>
//         <h1> Create.....</h1>
//       </main>
//     );
//   }

//   return (
//     <div>
//       <main>
//         <div className="form-container">
//           <h1>Create-Reel</h1>
//           <form onSubmit={handleSubmit}>
//             <label className="posImageFile" htmlFor="postImage">
//               Select Image
//             </label>
//             <input
//               hidden
//               ref={PostImageFile}
//               // onInput={(e) => {
//               //   setUsername(e.target.value);
//               // }}
//               type="file"
//               name="postImage"
//               id="postImage"
//               placeholder="Select Image"
//             />
//             <input
//               onInput={(e) => {
//                 setCaption(e.target.value);
//               }}
//               type="text"
//               name="caption"
//               id="caption"
//               value={caption}
//               placeholder="Enter caption"
//             />
//             <button className="button primary-button">Create-Reels</button>
//           </form>
//           {/* <p>
//             Don't have an account ? <Link to={"/register"}>Create One.</Link>
//           </p> */}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default ReelPost;

import React, { useRef, useState } from "react";
import "../style/CreateReel.scss"; // Alag SCSS file
import { usepost } from "../Hooks/usepost";
import { useNavigate } from "react-router";

const ReelPost = () => {
  const { handleCreateReel, loading } = usepost();
  const [caption, setCaption] = useState("");
  const PostImageFile = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const file = PostImageFile.current.files[0];
    await handleCreateReel(file, caption);
    navigate("/reels");
  };

  if (loading) {
    return (
      <main className="reel-upload-loading">
        <h1>Creating Reel...</h1>
      </main>
    );
  }

  return (
    <div className="create-reel-wrapper">
      {" "}
      {/* Unique Wrapper */}
      <main className="reel-main-container">
        <div className="reel-form-card">
          <h1 className="reel-title">Create Reel</h1>
          <form className="reel-form" onSubmit={handleSubmit}>
            <label className="reel-file-label" htmlFor="postImage">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                width="30"
                height="30"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"></path>
              </svg>
              <span>Select Video</span>
            </label>
            <input
              hidden
              ref={PostImageFile}
              type="file"
              name="postImage"
              id="postImage"
              accept="video/*"
            />
            <input
              className="reel-caption-field"
              onInput={(e) => setCaption(e.target.value)}
              type="text"
              name="caption"
              id="caption"
              value={caption}
              placeholder="Write a caption..."
            />
            <button className="reel-submit-btn">Create Reel</button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ReelPost;
