import mongoose from "mongoose";

const chatbotLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Reference to User
    },
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } // will auto add createdAt & updatedAt
);

const ChatbotLog = mongoose.model("ChatbotLog", chatbotLogSchema);
export default ChatbotLog;
