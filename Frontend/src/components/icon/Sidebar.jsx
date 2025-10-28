// Sidebar.jsx
import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import UserList from "../layout/Userlist";
import {useNavigate} from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setAuthUser, setOtherUsers, setSelectedUser } from "../../Redux/userSlice";


const Sidebar = () => {
    
     const [search,setsearch] = useState('');
     const [filteredUsers, setFilteredUsers] = useState([]);


     const {otherUsers} = useSelector((store) => store.user);
     const {authUser} = useSelector((store) => store.user);

    const navigate = useNavigate();
    const dispatch = useDispatch();


    const onSubmitHandler = async (e) => {
        e.preventDefault();
        const findUser = otherUsers?.find((user) => user.fullName.toLowerCase().includes(search.toLowerCase()));
        if(findUser){
            dispatch(setOtherUsers([findUser]));
        } else{
          toast.error('Not Found');
        }
        setsearch('');
    }

    const logoutHandler = async () => {
        try {
          const res = await axios.get(`http://localhost:8000/api/user/logout`)
             toast.success(res.data.message);
             navigate('/login');
             dispatch(setAuthUser(null));
             dispatch(setOtherUsers([]));
             dispatch(setSelectedUser(null));
        } catch (error) {
           console.log(error);
           toast.error(error.res.data.message);
        }
    }


  return (
    <div className="flex flex-col h-full w-[30%] p-4 bg-white/10 backdrop-blur-lg border-r border-white/10 text-white">
      {/* Search Bar */}
      <form onSubmit={onSubmitHandler} className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2 mb-4 border border-white/20 focus-within:bg-white/20 transition-all duration-300">
        <button type="submit" className="p-2 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md shadow-md hover:shadow-lg hover:bg-white/20 hover:border-white/30 transition-all duration-300 cursor-grab">
          <FaSearch className="text-white text-base" />
        </button>

        <input
          type="text"
          placeholder="Search users..."
          className="bg-transparent outline-none text-sm text-white placeholder-gray-400 w-full"
          value={search}
          onChange={(e) => setsearch(e.target.value)}
        />
      </form>

      {/* User List */}
      <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/10 hover:scrollbar-thumb-white/20">
        <UserList />
      </div>

      <button
        className="mt-4 w-full py-2 rounded-xl text-white font-semibold border border-white/20 shadow-[0_0_10px_rgba(255,0,255,0.4)] hover:shadow-[0_0_20px_rgba(255,0,255,0.7)] hover:scale-[1.02] transition-all duration-300 font-[Cursive]"
        style={{
          background: "linear-gradient(90deg, #ec4899, #8b5cf6, #3b82f6)", // pink → purple → blue
        }}
        onClick={logoutHandler}
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
