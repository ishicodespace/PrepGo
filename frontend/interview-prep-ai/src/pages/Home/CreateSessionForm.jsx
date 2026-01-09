import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import SpinnerLoader from "../../components/Loader/SpinnerLoader";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

const CreateSessionForm = () => {
  const [formData, setFormData] = React.useState({
    role: "",
    experience: "",
    topicsToFocus: "",
    description: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = React.useState(null);

  const navigate = useNavigate();
  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCreateSession = async (e) => {
    e.preventDefault();
    const { role, experience, topicsToFocus } = formData;
    if (!role || !experience || !topicsToFocus) {
      setError("Please fill all required fields.");
      return;
    }
    setError("");
    setIsLoading(true);
    try {
      // Make API call to create session
      const aiResponse = await axiosInstance.post(
        API_PATHS.AI.GENERATE_QUESTIONS,
        {
          role,
          experience,
          topicsToFocus,
          numberOfQuestions: 5,
        }
      );
      //should be an array [{question, answer}, ...]
      const generatedQuestions = aiResponse.data;

      const response = await axiosInstance.post(API_PATHS.SESSION.CREATE, {
        ...formData,
        questions: generatedQuestions,
      });
     if (response.data?.data?._id) {
       navigate(`/interview-prep/${response.data.data._id}`);
     }

    } catch (err) {
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("An error occurred while creating the session.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-xl font-semibold text-[#18181B]">
        Start a New Interview Prep Session
      </h3>

      <p className="mt-2 text-sm text-[#52525B]">
        Fill in the details below to create a new session.
      </p>

      <form onSubmit={handleCreateSession} className="mt-8 space-y-5">
        <Input
          value={formData.role}
          onChange={(e) => handleChange("role", e.target.value)}
          label="Target Role"
          placeholder="e.g., Software Engineer, Data Scientist"
          type="text"
        />

        <Input
          value={formData.experience}
          onChange={(e) => handleChange("experience", e.target.value)}
          label="Experience Level"
          placeholder="e.g.,1,2,3... years"
          type="number"
        />

        <Input
          value={formData.topicsToFocus}
          onChange={(e) => handleChange("topicsToFocus", e.target.value)}
          label="Topics to Focus On"
          placeholder="e.g., Algorithms, System Design, Behavioral Questions"
          type="text"
        />

        <Input
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          label="Additional Description"
          placeholder="Any specific details or preferences for your session"
          type="text"
        />

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="
    w-full mt-4 px-4 py-2.5
    rounded-lg
    bg-[#0EA5A4] text-white text-sm font-medium
    hover:bg-[#0D9488]
    transition
    disabled:opacity-50 disabled:cursor-not-allowed
    flex items-center justify-center gap-2
  "
        >
          {isLoading && <SpinnerLoader size={16} />}
          <span>Create Session</span>
        </button>
      </form>
    </div>
  );
};

export default CreateSessionForm;
