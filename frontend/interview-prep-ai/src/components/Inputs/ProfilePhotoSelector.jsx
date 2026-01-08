import { useState } from "react";
import React, { useRef } from "react";
import { LuUser, LuUpload, LuTrash } from "react-icons/lu";

const ProfilePhotoSelector = ({ image, setImage, preview, setPreview }) => {
  const inputRef = useRef(null);
  const [previewURL, setPreviewURL] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);

      const preview = URL.createObjectURL(file);
      if (setPreview) {
        setPreview(preview);
      }
      setPreviewURL(preview);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewURL(null);

    if (setPreview) {
      setPreview(null);
    }
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div
          className="relative w-32 h-32 rounded-full border-2 border-dashed border-[#0EA5A4]
                        flex items-center justify-center bg-[#ECFEFF]"
        >
          <LuUser className="text-4xl text-[#0EA5A4]" />

          <button
            type="button"
            className="absolute bottom-2 right-2 p-2 rounded-full
                       bg-[#0EA5A4] text-white hover:bg-[#0D9488] transition"
            onClick={onChooseFile}
          >
            <LuUpload size={16} />
          </button>
        </div>
      ) : (
        <div className="relative w-32 h-32 rounded-full overflow-hidden border border-[#E4E4E7]">
          <img
            src={preview || previewURL}
            alt="profile photo"
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            className="absolute bottom-2 right-2 p-2 rounded-full
                       bg-[#18181B] text-white hover:bg-[#27272A] transition"
            onClick={handleRemoveImage}
          >
            <LuTrash size={16} />
          </button>
        </div>
      )}
    </div>
  );
};


export default ProfilePhotoSelector;