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
        <div className="">
          <div className="">
            <div className="">
              <div className="">
                <div className=""></div>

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
        <div className="">
          <div className="">
            <div className="">
              <div className=""></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleInfoHeader;
