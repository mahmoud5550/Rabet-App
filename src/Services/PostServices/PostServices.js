import axios from "axios";

export function AllPosts() {
  return axios.get(`https://linked-posts.routemisr.com/posts?limit=50`, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
}

// ---------------------------------------------------------------------------------

export function getSinglePost(id) {
  return axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
}

// ---------------------------------------------------------------------------------

export async function getComment(commentContent, postId) {
  try {
    const { data } = await axios.post(
      `https://linked-posts.routemisr.com/comments`,
      {
        content: commentContent,
        post: postId,
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );

    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
  }
}

// ------------------------------------------------------

export async function createPostApi(myData) {
  let { data } = await axios.post(`https://linked-posts.routemisr.com/posts`, myData, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
  console.log(data);
  return data;
}
