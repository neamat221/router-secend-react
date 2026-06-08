import React from "react";
import { Link, useLoaderData, useNavigate } from "react-router";

const Posys = () => {
  const posts = useLoaderData();
  const navigate = useNavigate();

  const handelNav = (id) => {
    navigate(`/laptop`);
  };

  return (
    <div>
      <h2>Posts: {posts.length}</h2>
      <div>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              border: "2px solid yellow",
              borderRadius: "20px",
              padding: "10px",
              margin: "20px",
              hover: "bg-yellow-500",
            }}
          >
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button>
              <Link to={`/posts/${post.id}`}>Show details</Link>
            </button>
            <button
              style={{
                border: "1px solid yellow",
                borderRadius: "10px",
                padding: "10px",
                margin: "10px",
                hover: "bg-yellow-500",
              }}
            >
              info
            </button>
            <button onClick={() => handelNav(post.id)}>
              Details:{post.id}
            </button>
            {/* <button className={`bg-blue-500 hover:bg-yellow-500`}>
              Click Me
            </button> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Posys;
