import React from "react";

const RoleInfoHeader = ({
  role,
  topicsToFocus,
  experience,
  questions,
  description,
  lastUpdated,
}) => {
  return (
    <div className="w-full mb-10">
      {/* Top header section */}
      <div className="bg-white rounded-2xl border border-[#E4E4E7] p-6 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-xl bg-[#ECFEFF] flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-[#0EA5A4] opacity-80"></div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex flex-col">
                <div className="h-1 w-12 bg-[#0EA5A4] rounded-full mb-2"></div>

                <h2 className="text-2xl font-semibold text-[#18181B]">
                  {role}
                </h2>

                <p className="mt-2 text-sm text-[#52525B] max-w-3xl">
                  {description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meta information */}
      <div className="mt-4 flex flex-wrap gap-6 text-sm text-[#71717A]">
        <div className="px-4 py-2 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7]">
          Experience: {experience}
          {experience > 1 ? " years" : " year"}
        </div>

        <div className="px-4 py-2 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7]">
          {questions} Q&amp;A
        </div>

        <div className="px-4 py-2 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7]">
          Last Updated: {lastUpdated}
        </div>
      </div>

      {/* Decorative / spacing block */}
      <div className="mt-6">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-[#0EA5A4]" />
            <div className="w-2 h-2 rounded-full bg-[#0EA5A4]/60" />
            <div className="w-2 h-2 rounded-full bg-[#0EA5A4]/40" />
            <div className="w-2 h-2 rounded-full bg-[#0EA5A4]/20" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleInfoHeader;
