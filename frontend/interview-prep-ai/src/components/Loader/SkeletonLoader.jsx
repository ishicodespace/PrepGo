import React from "react";

const SkeletonLoader = ({ lines = 3 }) => {
  return (
    <div
      className="w-full bg-white border border-[#E4E4E7] rounded-2xl p-5 
                    shadow-sm animate-pulse"
    >
      {/* Header skeleton */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-[#E4E4E7]" />
        <div className="flex-1 h-4 rounded bg-[#E4E4E7]" />
      </div>

      {/* Body lines */}
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, index) => (
          <div key={index} className="h-3 w-full rounded bg-[#F4F4F5]" />
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;
