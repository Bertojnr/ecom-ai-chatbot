import express from "express";
import { chatbotHandler } from "../controllers/chatbotController.js";
import { protect } from "../middleware/authMiddleware.js";

const chatbotRouter = express.Router(), router = express.Router();

// Chatbot API
chatbotRouter.post("/", protect, chatbotHandler);

export default chatbotRouter;
