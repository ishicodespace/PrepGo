import React from "react";
import ProfileInfoCard from "../Cards/ProfileInfoCard";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full bg-white border-b border-[#E4E4E7]">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
                      h-16 flex items-center justify-between"
      >
        <Link to="/dashboard">
          <h2
            className="text-lg font-semibold text-[#18181B] 
                         hover:text-[#0EA5A4] transition"
          >
            PrepGo
          </h2>
        </Link>

        <ProfileInfoCard />
      </div>
    </div>
  );
};

export default Navbar;
