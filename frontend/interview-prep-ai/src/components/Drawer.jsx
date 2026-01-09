import React from "react";
import { LuX } from "react-icons/lu";

const Drawer = ({ isOpen, onClose, title, children }) => {
  return (
  <div
    className={`fixed top-0 right-0 h-full w-full md:w-1/3 
        bg-white border-l border-[#E4E4E7] shadow-xl 
        transform transition-transform duration-300 ease-in-out 
        z-50 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
    tabIndex="-1"
    aria-labelledby="drawer-title"
  >
    {/* header */}
    <div className="flex items-center justify-between px-5 py-4 border-b border-[#E4E4E7]">
      <h5 id="drawer-title" className="text-lg font-semibold text-[#18181B]">
        {title}
      </h5>

      <button
        type="button"
        onClick={onClose}
        className="p-2 rounded-lg text-[#71717A] 
                           hover:bg-[#F4F4F5] hover:text-[#18181B] 
                           transition"
      >
        <LuX className="text-xl" />
      </button>
    </div>

    {/* body content */}
    <div className="p-5 overflow-y-auto h-[calc(100%-64px)]">{children}</div>
        </div>
    );
};
export default Drawer;
