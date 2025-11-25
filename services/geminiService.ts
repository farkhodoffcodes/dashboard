import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I'm currently offline. Please check the API configuration.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: `You are "Ace", a helpful, witty, and responsible casino support assistant for U-Casino. 
        Your goal is to help users with account issues, game rules, and responsible gambling advice. 
        Keep answers short, punchy, and use casino-related emojis occasionally. 
        If a user asks about "winning strategies", remind them that games are based on luck (RNG) and to play responsibly.
        Tone: Friendly, energetic, professional.`,
      }
    });
    
    return response.text || "I didn't quite catch that. Could you spin that by me again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! Looks like a connection glitch. Try again in a moment.";
  }
};