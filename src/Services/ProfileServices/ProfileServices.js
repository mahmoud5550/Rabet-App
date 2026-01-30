import axios from "axios";

export async function getUserProfile() {
  const { data } = await axios.get(`https://linked-posts.routemisr.com/users/profile-data`, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
  return data;
}

export async function getUserPosts(id) {
  const { data } = await axios.get(`https://linked-posts.routemisr.com/users/${id}/posts`, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
  return data;
}
