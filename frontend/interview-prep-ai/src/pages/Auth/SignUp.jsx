import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector";
import { uploadImage } from "../../utils/uploadImage";

const Signup = ({ setCurrentPage }) => {
  const [profilePic, setProfilePic] = useState(null); //stores uploaded profile picture
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null);

  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  //handle signup form submit
  const handleSignup = async (e) => {
    e.preventDefault();

    let profileImageURL = null;

    if (!fullName) {
      setError("Full name is required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password || password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    setError(null);
    // Signup API call
    try {
      //upload profile picture if exists
      if (profilePic) {
        const imgUploadRes = await uploadImage(profilePic);
        profileImageURL = imgUploadRes.imageUrl || "";
      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: fullName,
        email,
        password,
        profileImageURL,
      });
      const { token } = response.data;
      // Store token in localStorage
      if (token) {
        updateUser(response.data);
        localStorage.setItem("token", token);
        navigate("/dashboard");
      }
    } catch (err) {
      if (err.response && err.response.data.message) {
        setError("Signup failed. Please check your details and try again.");
      } else {
        setError("An unexpected error occurred. Please try again later.");
      }
    }
  };

  return (
    <div className="w-full">
      {/* Heading */}
      <h3 className="text-2xl font-semibold text-[#18181B]">
        Create an Account
      </h3>

      <p className="mt-2 text-sm text-[#52525B]">
        Join us by filling out the form below.
      </p>

      <form onSubmit={handleSignup} className="mt-6 space-y-6">
        {/* Profile photo selector */}
        <div className="flex justify-center">
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
        </div>

        {/* Input fields */}
        <div className="space-y-5">
          <Input
            value={fullName}
            onChange={({ target }) => setFullName(target.value)}
            label="Full Name"
            placeholder="Enter your full name"
            type="text"
          />

          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email Address"
            placeholder="Enter your email"
            type="email"
          />

          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            placeholder="Min 8 characters"
            type="password"
          />
        </div>

        {/* Error message */}
        {error && <p className="text-sm text-red-500 text-center">{error}</p>}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full mt-2 px-4 py-3 rounded-xl 
                     bg-[#0EA5A4] text-white font-semibold
                     hover:bg-[#0D9488] transition"
        >
          Sign Up
        </button>

        {/* Footer */}
        <p className="text-sm text-[#71717A] text-center">
          Already have an account?{" "}
          <button
            type="button"
            className="text-[#0EA5A4] font-medium hover:underline"
            onClick={() => {
              setCurrentPage("login");
            }}
          >
            Log in
          </button>
        </p>
      </form>
    </div>
  );
};

export default Signup;
