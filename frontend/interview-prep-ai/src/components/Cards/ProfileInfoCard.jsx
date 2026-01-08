import React, { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

const ProfileInfoCard = () => {
  const { user, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/");
  };

  return user && (
    <div
      className="flex items-center gap-4 p-4 bg-white rounded-2xl 
                    border border-[#E4E4E7] shadow-sm"
    >
      {/* Profile image */}
      <img
        src=""
        alt=""
        className="w-12 h-12 rounded-full bg-[#F4F4F5] 
                   border border-[#E4E4E7] object-cover"
      />

      {/* User info */}
      <div className="flex flex-col">
        <div className="text-sm font-semibold text-[#18181B]">
          {user.name || ""}
        </div>

        <button
          className="mt-1 text-xs font-medium text-[#0EA5A4] 
                     hover:underline"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileInfoCard;
