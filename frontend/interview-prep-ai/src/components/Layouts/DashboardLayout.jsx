import React from "react";
import { UserContext } from "../../context/UserContext";
import Navbar from "../Layouts/Navbar";

const DashboardLayout = ({ children }) => {
    const { user } = React.useContext(UserContext);
    return (<div>
       <Navbar/>
        {user && <div>{children}</div>}
    </div>
    )
};

export default DashboardLayout;