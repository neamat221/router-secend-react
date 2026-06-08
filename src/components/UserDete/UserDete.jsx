import React from "react";
import { useLoaderData } from "react-router";

const UserDete = () => {
  const user = useLoaderData();
  //   console.log(user);
  const { name, website, company } = user;
  return (
    <div>
      <h3>user deteles heare</h3>
      <h2>Name: {name}</h2>
      <h4>Website: {website}</h4>
      {/* <h4>company: {company}</h4> */}
    </div>
  );
};

export default UserDete;
