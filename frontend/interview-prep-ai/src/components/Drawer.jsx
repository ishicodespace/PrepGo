import React from "react";
import { LuX } from "react-icons/lu";

const Drawer = ({ isOpen, onClose, title }) => {
    return
    <div
        className={`fixed top-0 right-0 h-full w-full md:w-1/3 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${isOpen ? "translate-x-0" : "translate-x-full"
            }`}
        tabIndex="-1"
    aria-labelledby="drawer-title">
        {/* header */}
        <div className="">
            <h5 id="drawer-title" className="">{title}</h5>
            <button
                type="button"
                onClick={onClose}
                className=""
            >
                <LuX className="" />
            </button>
        </div>
        {/* body content */}
        <div className="">
            {children}  
            </div>
    </div>
}
export default Drawer;