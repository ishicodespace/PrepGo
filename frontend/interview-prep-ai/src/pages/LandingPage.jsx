import { useNavigate } from "react-router-dom"; // allows you to navigate to another page
import { useContext, useState } from "react";
import { LuSparkles } from "react-icons/lu";
import { APP_FEATURES } from "../utils/data"; // Array of feature data shown in the Features section
import Modal from "../components/Modal"; // Reusable Modal component (popup box)
import Login from "./Auth/Login";
import Signup from "./Auth/SignUp";
import { UserContext } from "../context/UserContext";
import ProfileInfoCard from "../components/Cards/ProfileInfoCard";

export default function LandingPage() {
  const{user}=useContext(UserContext);
  // Function used to navigate to another route (e.g. "/login")
  const navigate = useNavigate();

  // Controls whether the authentication modal is open or closed which contains login/signup forms
  // false = modal hidden, true = modal visible
  const [openAuthModal, setOpenAuthModal] = useState(false);

  // Controls which page is shown INSIDE the modal
  // Possible values: "login" or "signup"
  const [currentPage, setCurrentPage] = useState("login");

const handleCTA=()=>{
  if(!user){
    setOpenAuthModal(true);
  }
  else{
    navigate("/dashboard");
  }
}

  return (
    <>
      {/* MAIN LANDING PAGE */}
      <div className="min-h-screen bg-[#FAFAF9] text-[#18181B]">
        {/* NAVBAR */}
        <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          {/* App name */}
          <div className="text-xl font-semibold tracking-tight">
            Interview Prep AI
          </div>

          {/*button when clicked:
            1. openAuthModal becomes true
            2. Modal appears on screen*/}
        { user?<ProfileInfoCard /> : (<button
            onClick={() => setOpenAuthModal(true)}
            className="px-5 py-2 rounded-full bg-[#0EA5A4] text-white font-medium hover:bg-[#0D9488] transition"
          >
            Login / Sign Up
          </button>)}
        </nav>

        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 mt-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* LEFT SIDE TEXT CONTENT */}
          <div>
            {/* Small badge */}
            <span
              className="inline-flex items-center gap-2 mb-5 px-5 py-1 rounded-full text-sm font-medium 
              bg-[#CCFBF1] text-[#0EA5A4] border border-[#0EA5A4]"
            >
              <LuSparkles className="text-sm" />
              AI Powered
            </span>

            {/* Main heading */}
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Ace Interviews with <br />
              <span className="text-[#0EA5A4]">AI-Powered </span>Learning
            </h1>

            {/* Supporting text */}
            <p className="mt-8 text-lg text-[#52525B] max-w-xl">
              Practice role-specific interview questions, get instant AI
              feedback, and improve your answers the smart way — no clutter, no
              noise.
            </p>

            {/* CTA button that navigates to /login route */}
            <div className="mt-10 flex items-center gap-5">
              <button
                onClick={() => navigate("/login")}
                className="px-8 py-4 rounded-xl bg-[#18181B] text-white font-semibold hover:bg-[#27272A] transition"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* RIGHT SIDE VISUAL CARD */}
          <div className="relative hidden lg:block">
            {/* Decorative background blobs */}
            <div className="absolute -top-12 -left-12 w-72 h-72 rounded-full bg-[#99F6E4] blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-[#E4E4E7] blur-3xl opacity-40"></div>

            {/* Example feedback card */}
            <div className="relative bg-white rounded-3xl p-8 shadow-lg">
              <p className="text-sm text-[#71717A] mb-3">Example AI Feedback</p>
              <p className="text-lg font-medium leading-relaxed text-[#18181B]">
                “Your answer shows good understanding, but try structuring it
                using a clear example and outcome. Consider mentioning
                trade-offs.”
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* FEATURES SECTION */}
      <section className="bg-[#FAFAF9] py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section heading */}
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight text-[#18181B]">
              Features that Make Interview Prep Easy
            </h2>
            <p className="mt-4 text-lg text-[#52525B]">
              Everything you need to practice smarter, get better feedback, and
              confidently crack interviews.
            </p>
          </div>

          {/* First 3 feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {APP_FEATURES.slice(0, 3).map((feature) => (
              <div
                key={feature.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#E4E4E7] hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold text-[#18181B]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[#52525B] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Remaining feature cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {APP_FEATURES.slice(3, 5).map((feature) => (
              <div
                key={feature.id}
                className="bg-[#F4F4F5] rounded-2xl p-6 border border-[#E4E4E7]"
              >
                <h3 className="text-lg font-semibold text-[#18181B]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[#52525B]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTH MODAL */}
      <Modal
        // stores value of openAuthModal (true/false)
        isOpen={openAuthModal}
        // Runs when user clicks x or closes modal
        onClose={() => {
          setOpenAuthModal(false); // close modal
          setCurrentPage("login"); 
        }}
      >
        {/* Conditionally render Login or Signup inside modal */}
        {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
        {currentPage === "signup" && <Signup setCurrentPage={setCurrentPage} />}
      </Modal>
    </>
  );
}
