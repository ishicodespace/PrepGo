import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import Signup from "./SignUp";
import { validateEmail } from "../../utils/helper";
import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/UserContext";

const Login = ({ setCurrentPage }) => {
  //login receives setCurrentPage as prop from LandingPage
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { updateUser } = useContext(UserContext);
  
  const navigate = useNavigate();

  // handle login form submit
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password || password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setError(null);

    // Login API call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });

      const { token } = response.data;
      // Store token in localStorage
      if (token) {
        updateUser(response.data)
        localStorage.setItem("token", token);
        navigate("/dashboard");
      }
    } catch (err) {
      if (err.response && err.response.data.message) {
        setError("Login failed. Please check your credentials and try again.");
      } else {
        setError("An unexpected error occurred. Please try again later.");
      }
    }
  };

  return (
    <div className="w-full">
      {/* Heading */}
      <h3 className="text-2xl font-semibold text-[#18181B]">Welcome Back</h3>
      <p className="mt-2 text-sm text-[#52525B]">
        Please enter your details to log in
      </p>

      {/* Form */}
      <form onSubmit={handleLogin} className="mt-8 space-y-5">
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

        {/* Error message */}
        {error && <p className="text-sm text-red-500">{error}</p>}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full mt-4 px-4 py-3 rounded-xl bg-[#18181B] 
                     text-white font-semibold hover:bg-[#27272A] transition"
        >
          Log In
        </button>
      </form>

      {/* Footer */}
      <p className="mt-6 text-sm text-[#71717A] text-center">
        Don’t have an account?{" "}
        <button
          type="button"
          onClick={() => setCurrentPage("signup")}
          className="text-[#0EA5A4] font-medium hover:underline"
        >
          Sign up
        </button>
      </p>
    </div>
  );
};

export default Login;
