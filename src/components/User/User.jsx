import React, { useState } from "react";
import { Suspense } from "react";
import { Link } from "react-router";
import U2 from "../U2/U2.jsx";

const User = ({ user }) => {
  const [show, setInfo] = useState(false);
  const { id, name, email, phone } = user;

  const up = fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then(
    (res) => res.json(),
  );

  const userStely = {
    border: "2px solid yellow",
    borderRadius: "20px",
    padding: "10px",
    margin: "20px",
  };

  return (
    <div style={userStely}>
      <h3>Name: {name}</h3>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <Link to={`/users/${id}`}>Show deteles</Link>
      <div>
        <button onClick={() => setInfo(!show)}>
          {show ? "hide" : "show"} info
        </button>
        {show && (
          <Suspense fallback={<span>loding.....</span>}>
            <U2 up={up}></U2>
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default User;
