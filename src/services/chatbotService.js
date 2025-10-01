import axios from "axios";

const askAI = async (question) => {
  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      { 
        contents: [
          {
            parts: [{ text: question }]
          }
        ]
      },
      {
        headers: {
          "x-goog-api-key": process.env.GEMINI_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    const candidates = response.data.candidates;
    if (candidates && candidates.length > 0) {
      const part = candidates[0].content.parts[0];
      return part.text || "No text generated.";
    }

    return "No valid response from AI.";
  } catch (error) {
    // ✅ FIX: Safely log non-circular error details
    console.error("❌ Gemini API Request Failed:");
    console.error("  Status:", error.response?.status);
    console.error("  Message:", error.message);

    // Only log the data if it exists and is simple (it's often a simple error JSON)
    if (error.response?.data) {
      console.error("  Response Data:", JSON.stringify(error.response.data, null, 2));
    }
    
    // Return a specific error string that the controller can check for
    return null; 
  }
};

export default askAI;