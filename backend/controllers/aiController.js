const { GoogleGenAI } = require("@google/genai");
const { conceptExplainPrompt,questionAnswerPrompt } = require("../utils/prompts");

const ai=new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

// @desc Generate interview questions and answers using gemini model
// @route POST /api/ai/generate-questions
// @access Private
const generateInterviewQuestions = async (req, res) => {
    try {
        const { role, experience, topicsToFocus, numberOfQuestions } = req.body;
        
        if(!role || !experience || !topicsToFocus || !numberOfQuestions) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const prompt=questionAnswerPrompt(role, experience, topicsToFocus, numberOfQuestions);

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        let rawText = response.text;
        const cleanedText = rawText
            .replace(/^```json\s*/, "") // Remove leading ```json
            .replace(/```$/, "") // Remove trailing ```
            .trim(); // Trim whitespace
        
        //now safe to parse
        const data = JSON.parse(cleanedText);
        res.status(200).json( data);
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to generate questions",
            error: error.message
        });
    }
};


// @desc Generate explanation for a concept using gemini model
// @route POST /api/ai/generate-explanation
// @access Private
const generateConceptExplanation = async (req, res) => {
    try {
        const { question } = req.body;
        if(!question) {
            return res.status(400).json({ message: "Question is required" });
        }
        const prompt=conceptExplainPrompt(question);

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        let rawText = response.text;
        const cleanedText = rawText
            .replace(/^```json\s*/, "") // Remove leading ```json
            .replace(/```$/, "") // Remove trailing ```
            .trim(); // Trim whitespace
        
        //now safe to parse
        const data = JSON.parse(cleanedText);
        
        res.status(200).json( data);
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to generate explanation",
            error: error.message
        });
    }
}

module.exports = { generateInterviewQuestions, generateConceptExplanation };