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

  return (
    user && (
      <div
        className="flex items-center gap-3 px-3 py-1.5
                   bg-white rounded-full
                   border border-[#E4E4E7]
                   hover:shadow-sm transition"
      >
        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full bg-[#F4F4F5]
                     border border-[#E4E4E7]
                     flex items-center justify-center
                     text-xs font-semibold text-[#52525B]"
        >
          {user.name?.[0]?.toUpperCase()}
        </div>

        {/* User info */}
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-medium text-[#18181B]">
            {user.name || ""}
          </span>

          <button
            className="text-xs text-[#0EA5A4] hover:underline text-left"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    )
  );
};

export default ProfileInfoCard;
