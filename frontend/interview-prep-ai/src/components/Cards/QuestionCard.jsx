import React, { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuPin, LuPinOff, LuSparkles } from "react-icons/lu";
import AIResponsePreview from "../../pages/InterviewPrep/components/AIResponsePreview";

const QuestionCard = ({
  question,
  answer,
  onLearnMore,
  isPinned,
  onTogglePin,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isExpanded) {
      const contentHeight = contentRef.current.scrollHeight;
      setHeight(contentHeight + 10);
    } else {
      setHeight(0);
    }
  }, [isExpanded]);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="group w-full">
      <div
        className="bg-white border border-[#E4E4E7] rounded-2xl 
                      shadow-sm hover:shadow-md transition"
      >
        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span
                className="flex items-center justify-center w-8 h-8 
                               rounded-full bg-[#ECFEFF] text-[#0EA5A4] 
                               font-semibold text-sm"
              >
                Q
              </span>

              <h3
                className="text-sm font-medium text-[#18181B] 
                           leading-relaxed cursor-pointer"
                onClick={toggleExpand}
              >
                {question}
              </h3>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <div
                className={`flex gap-2 ${
                  isExpanded ? "flex" : "md:hidden group-hover:flex"
                }`}
              >
                <button
                  className="p-2 rounded-lg hover:bg-[#F4F4F5] transition"
                  onClick={onTogglePin}
                >
                  {isPinned ? (
                    <LuPinOff className="text-[#EF4444]" />
                  ) : (
                    <LuPin className="text-[#71717A]" />
                  )}
                </button>

                <button
                  className="flex items-center gap-1 px-3 py-2 
                             rounded-lg text-xs font-medium 
                             text-[#0EA5A4] bg-[#ECFEFF] 
                             hover:bg-[#CCFBF1] transition"
                  onClick={() => {
                    setIsExpanded(true);
                    onLearnMore();
                  }}
                >
                  <LuSparkles className="text-sm" />
                  <span>Learn More</span>
                </button>
              </div>

              <button
                className="p-2 rounded-lg hover:bg-[#F4F4F5] transition"
                onClick={toggleExpand}
              >
                <LuChevronDown
                  size={24}
                  className={`transform transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Expandable content */}
          <div
            className="overflow-hidden transition-all duration-300"
            style={{ maxHeight: `${height}px` }}
          >
            <div
              ref={contentRef}
              className="mt-4 text-sm text-[#52525B] leading-relaxed"
            >
             <AIResponsePreview content={answer} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
