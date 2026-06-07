import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

export async function login(username, password) {
  const response = await api.post("/login", {
    username,
    password,
  });
  return response.data;
}

export async function register(username, email, password) {
  const response = await api.post("/register", {
    username,
    email,
    password,
  });
  return response.data;
}

export async function getme() {
  const response = await api.get("/get-me");
  return response.data;
}

export async function getAllUsers() {
  const response = await api.get("/all-users");
  return response.data;
}

export async function getFollowers() {
  const response = await api.get("/followers");
  return response.data;
}

export async function getFollow(FollowUsername) {
  const response = await api.post("/follow/" + FollowUsername);
  return response.data;
}

export async function getUnFollow(unFollowUsername) {
  const response = await api.post("/unfollow/" + unFollowUsername);
  return response.data;
}

export async function UserProfile(ProfileImage, bio) {
  const formData = new FormData();
  formData.append("ProfileImage", ProfileImage);
  formData.append("bio", bio);
  const response = await api.put("/profile-update", formData);
  return response.data;
}
