import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Input = ({ value, onChange, label, placeholder, type }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full">
      {/* Label */}
      <label className="block mb-2 text-sm font-medium text-[#18181B]">
        {label}
      </label>

      {/* Input wrapper */}
      <div className="relative">
        <input
          type={
            type === "password" ? (showPassword ? "text" : "password") : type
          }
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e)}
          className="w-full px-4 py-3 rounded-xl border border-[#E4E4E7]
                     bg-white text-[#18181B] placeholder-[#A1A1AA]
                     focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]
                     focus:border-[#0EA5A4] transition"
        />

        {/* Password toggle icon */}
        {type === "password" && (
          <button
            type="button"
            onClick={toggleShowPassword}
            className="absolute right-4 top-1/2 -translate-y-1/2 
                       text-[#71717A] hover:text-[#18181B] transition"
          >
            {showPassword ? (
              <FaRegEyeSlash size={18} />
            ) : (
              <FaRegEye size={18} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
