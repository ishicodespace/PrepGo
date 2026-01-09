import React from "react";

const DeleteAlertContent = ({ content, onDelete }) => {
  return (
    <div className="p-5">
      <p className="text-sm text-[#52525B] leading-relaxed">{content}</p>

      <div className="flex justify-end gap-3 mt-6">
        <button
          type="button"
          onClick={onDelete}
          className="px-4 py-2 rounded-lg
                     bg-[#EF4444] text-white text-sm font-medium
                     hover:bg-[#DC2626] transition
                     focus:outline-none focus:ring-2
                     focus:ring-red-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteAlertContent;
