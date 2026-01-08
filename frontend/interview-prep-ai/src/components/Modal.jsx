import React from "react";


const Modal = ({ children, isOpen, onClose, title, hideHeader }) => {
  if (!isOpen) return null;
  return (
    
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full ">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-md mx-4 bg-[#FAFAF9] rounded-2xl shadow-xl border border-[#E4E4E7]">
        
        {/* Modal Header */}
        {!hideHeader && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E4E7]">
            <h3 className="text-lg font-semibold text-[#18181B]">
              {title}
            </h3>

            <button
              type="button"
              onClick={onClose}
              className="text-[#71717A] hover:text-[#18181B] transition"
            >
              <svg
                className="w-4 h-4"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="px-6 py-6 text-[#18181B]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;



// Modal = (props) => {
//   show box
//   if header not hidden:
//     show title
//   show close button
//   show whatever content user gives me
// }
