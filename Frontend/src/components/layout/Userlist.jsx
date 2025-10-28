// UserList.jsx
import React from "react";
import UserItem from "./Useritem";
import useGetUsers from "../../Hooks/useGetUsers";
import { useSelector } from "react-redux";

const UserList = () => {

  useGetUsers();

   const {otherUsers} = useSelector(store => store.user);

   if (!otherUsers) return <div className="text-white">Loading users...</div>;
 //early return

  return (
    <div className="flex flex-col gap-2">

      {
        otherUsers?.map((user) => (
          <UserItem key={user._id} user={user} />
        ))
      }
    </div>
  );
};

export default UserList;
