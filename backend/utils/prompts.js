const questionAnswerPrompt = ( role, experience, topicsToFocus, numberOfQuestions )=> (`
    You are an AI assistant that generates interview questions and answers.

    Task: Generate a list of ${numberOfQuestions} interview questions along with their answers based on the following criteria:
    - Role: ${role}
    - Experience Level: ${experience}
    - Topics to Focus On: ${topicsToFocus}
    For each question, provide a concise and accurate answer.
    Return a pure JSON array in the following format:
    [
    {
    "question": "Question 1",
    "answer": "Answer to question 1"
    },
    ...
    ]
    Important:Do not include any explanations or additional text outside the JSON array.
`);

const conceptExplainPrompt = (question) => (`
    You are an AI assistant that explains concepts clearly and concisely.

    Task: Provide a clear and concise explanation for the following concept:
    - Concept: ${question}
    After the explanation, provide a simple example to illustrate the concept.
    Keep the formatting clean and easy to read.
    Return tje result as a valid JSON object in the following format:
    {
    "title": "Concept Title",
    "explanation": "Clear and concise explanation of the concept.",
    "example": "A simple example illustrating the concept."
    }
    Important: Do not include any explanations or additional text outside the JSON object.
`);
module.exports = { questionAnswerPrompt, conceptExplainPrompt };