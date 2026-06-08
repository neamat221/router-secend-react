import { use } from "react";

const Users2 = ({ userPromise }) => {
  const users = use(userPromise);

  return (
    <div>
      <h2>Users: {users.length}</h2>
    </div>
  );
};

export default Users2;
