import React from "react";
import { useLoaderData } from "react-router";

const PostDete = () => {
  const post = useLoaderData();
  const { title, body, userId } = post;
  return (
    <div>
      <h3>Post Details</h3>
      <h2>Title: {title}</h2>
      <p>{body}</p>
      <p>User ID: {userId}</p>
    </div>
  );
};

export default PostDete;
