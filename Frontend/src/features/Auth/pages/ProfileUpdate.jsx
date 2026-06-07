import React, { useRef, useState } from "react";
import "../style/form.scss";
import { useNavigate } from "react-router";
import { useAuth } from "../Hooks/useAuth";
import "../style/Edit.scss";
const ProfileUpdate = () => {
  const { handleUserProfile, loading } = useAuth();
  const [Bio, setBio] = useState("");
  const PostImageFile = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const file = PostImageFile.current.files[0];
    await handleUserProfile(file, Bio);
    navigate("/user-profile");
  };

  if (loading) {
    return (
      <main>
        <h1> Updating.....</h1>
      </main>
    );
  }
  return (
    <div>
      <main>
        <div className="form-container  form-container1 ">
          <h1>Edit Profile</h1>
          <form onSubmit={handleSubmit}>
            <label className="posImageFile" htmlFor="postImage">
              Select-Image
            </label>
            <input
              hidden
              ref={PostImageFile}
              type="file"
              name="postImage"
              id="postImage"
              placeholder="Select-Image"
            />
            <input
              onInput={(e) => {
                setBio(e.target.value);
              }}
              type="text"
              name="Bio"
              id="Bio"
              value={Bio}
              placeholder="Enter your Bio..."
            />
            <button className="button primary-button">Edit Profile</button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ProfileUpdate;
