import askAI from "../services/chatbotService.js";
import ChatbotLog from "../models/chatBotModel.js";

// @desc    Handle chatbot request
// @route   POST /api/chatbot
// @access  Private
const chatbotHandler = async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ message: "Please provide a question." });
  }

  // Get AI response
  const answer = await askAI(question);

  // Save Q&A log
  await ChatbotLog.create({
    user: req.user?._id,
    question,
    answer,
  });

  res.json({ question, answer });
};

export { chatbotHandler };



