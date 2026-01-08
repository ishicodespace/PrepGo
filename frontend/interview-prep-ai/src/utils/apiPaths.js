export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/auth/register", //sign up new user
    LOGIN: "/api/auth/login", //login existing user
    GET_PROFILE: "/api/auth/profile", //get user profile details
  },

  IMAGE: {
    UPLOAD_IMAGE: "/api/image/upload-image", //upload user profile image
  },

  AI: {
    GENERATE_QUESTIONS: "/api/ai/generate-questions", //generate interview questions using AI
    GENERATE_EXPLANATION: "/api/ai/generate-explanation", //generate explanation for a question using AI
  },

  SESSION: {
    CREATE: "/api/sessions/create", //create new session with questions
    GET_ALL: "/api/sessions/my-sessions", //get all sessions for a user
    GET_ONE: (id) => `/api/sessions/${id}`, //get one session by id
    DELETE: (id) => `/api/sessions/${id}`, //delete session by id
  },

  QUESTION: {
    ADD_TO_SESSION: "/api/questions/add", //add more questions to session
    PIN: (id) => `/api/questions/${id}/pin`, //pin or unpin question
    UPDATE_NOTES: (id) => `/api/questions/${id}/note`, //update notes for a question
  },
};
