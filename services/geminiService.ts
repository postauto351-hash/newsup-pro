
import { GoogleGenAI } from "@google/genai";

// Fix: Use process.env.API_KEY directly as per guidelines
const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const summarizeNews = async (title: string, content: string): Promise<string> => {
  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize this news article in 2 short sentences. Title: ${title}. Content: ${content}`,
      config: {
        temperature: 0.7,
      }
    });
    // Fix: access .text property directly (it is not a method)
    return response.text || "Summary unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate AI summary.";
  }
};
