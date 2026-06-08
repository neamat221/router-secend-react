import React, { use } from "react";

const U2 = ({ up }) => {
  const post = use(up);

  return (
    <div>
      <p>UserId: {post.userId}</p>
      <p>Title: {post.title}</p>
    </div>
  );
};

export default U2;
