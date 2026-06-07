import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export async function getFeed() {
  const response = await api.get("/api/posts/feed");
  return response.data;
}

export async function getReels() {
  const response = await api.get("/api/getallreels");
  return response.data;
}

export async function getUserPost() {
  const response = await api.get("/api/posts/");
  return response.data;
}

export async function CreatePost(PostImage, caption) {
  const formData = new FormData();
  formData.append("image", PostImage);
  formData.append("caption", caption);
  const response = await api.post("/api/posts/", formData);
  return response.data;
}

export async function CreateReel(ReelImage, caption) {
  const formData = new FormData();
  formData.append("video", ReelImage);
  formData.append("caption", caption);
  const response = await api.post("/api/reels/", formData);
  return response.data;
}

export async function getProfileDetails(userId) {
  const response = await api.get("/api/posts/ProfileDetails/" + userId);
  return response.data;
}

export async function getPostDetails(postsId) {
  const response = await api.get("/api/posts/details/" + postsId);
  return response.data;
}

export async function likePost(postId) {
  const response = await api.post("/api/like/" + postId);
  return response.data;
}

export async function unLikePost(postId) {
  const response = await api.post("/api/unlike/" + postId);
  return response.data;
}

export async function likeReels(reelId) {
  const response = await api.post("/api/reelLiked/" + reelId);
  return response.data;
}

export async function unLikeReels(reelId) {
  const response = await api.post("/api/reelUnliked/" + reelId);
  return response.data;
}

export async function CreateComment(ContentType, ContentId, Text) {
  const response = await api.post("/api/comment", {
    ContentType,
    ContentId,
    Text,
  });
  return response.data;
}

export async function GetsComment(ContentType, ContentId) {
  const response = await api.get(
    `/api/comment/getdetails?ContentType=${ContentType}&ContentId=${ContentId}`,
  );
  return response.data;
}
