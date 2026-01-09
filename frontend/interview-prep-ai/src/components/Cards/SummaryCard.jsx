import React from "react";
import { LuTrash } from "react-icons/lu";
import { getInitials } from "../../utils/helper";

const SummaryCard = ({
  colors,
  role,
  topicsToFocus,
  experience,
  questions,
  description,
  lastUpdated,
  onSelect,
  onDelete,
}) => {
  return (
    <div
      className="group cursor-pointer rounded-2xl bg-white 
                 border border-[#E4E4E7] shadow-sm 
                 hover:shadow-md transition p-4"
      onClick={onSelect}
    >
      {/* Top Section */}
      <div
        className="rounded-xl p-4 mb-4"
        style={{ background: colors.bgcolor }}
      >
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div
            className="w-10 h-10 rounded-full bg-white/80 
                       flex items-center justify-center 
                       text-sm font-semibold text-[#18181B]"
          >
            <span>{getInitials({ title: role })}</span>
          </div>

          {/* Content container */}
          <div className="flex-1">
            {/* Title and skills (reserved space) */}
            <div className="mb-1 text-xs text-[#71717A]">
              {/* future tags / skills */}
            </div>

            <h2 className="text-lg font-semibold text-[#18181B]">{role}</h2>

            <p className="mt-1 text-sm text-[#52525B] line-clamp-2">
              {topicsToFocus}
            </p>
          </div>
        </div>
      </div>

      {/* Delete Button */}
      <button
        className="flex items-center gap-1 text-xs font-medium 
                   text-red-500 hover:text-red-600 
                   hover:underline mb-4"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      >
        <LuTrash className="text-sm" />
        Delete
      </button>

      {/* Bottom Meta Section */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-4 text-xs text-[#71717A]">
          <div className="flex items-center gap-1">
            Experience: {experience}
            {experience == 1 ? " year" : " years"}
          </div>

          <div className="flex items-center gap-1">{questions} Q&amp;A</div>

          <div className="flex items-center gap-1">
            Last Updated: {lastUpdated}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#52525B] leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
};

export default SummaryCard;
