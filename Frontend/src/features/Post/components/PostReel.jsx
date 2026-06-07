import React, { useRef, useState } from "react";
import "../style/CreatePost.scss";
import { usepost } from "../Hooks/usepost";
import { useNavigate } from "react-router";
const PostReel = () => {
  const { handleCreatePost, loading } = usepost();
  const [caption, setCaption] = useState("");
  const PostImageFile = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const file = PostImageFile.current.files[0];
    await handleCreatePost(file, caption);
    console.log("heelo");
    navigate("/feed");
  };

  if (loading) {
    return (
      <main>
        <h1> Create.....</h1>
      </main>
    );
  }

  return (
    <div>
      <main>
        <div className="form-container">
          <h1>Create-Post</h1>
          <form onSubmit={handleSubmit}>
            <label className="posImageFile" htmlFor="postImage">
              Select Image
            </label>
            <input
              hidden
              ref={PostImageFile}
              // onInput={(e) => {
              //   setUsername(e.target.value);
              // }}
              type="file"
              name="postImage"
              id="postImage"
              placeholder="Select Image"
            />
            <input
              onInput={(e) => {
                setCaption(e.target.value);
              }}
              type="text"
              name="caption"
              id="caption"
              value={caption}
              placeholder="Enter caption"
            />

            <button className="button primary-button" disabled={loading}>
              {loading ? "Uploading..." : "Create Post"}
            </button>
          </form>
          {/* <p>
            Don't have an account ? <Link to={"/register"}>Create One.</Link>
          </p> */}
        </div>
      </main>
    </div>
  );
};

export default PostReel;
