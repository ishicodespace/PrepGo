import React from "react";
import { UserContext } from "../../context/UserContext";
import Navbar from "../Layouts/Navbar";

const DashboardLayout = ({ children }) => {
  const { user } = React.useContext(UserContext);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Navbar />

      {user && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
