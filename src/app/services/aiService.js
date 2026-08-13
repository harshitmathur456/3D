import { GoogleGenAI } from "@google/genai";
import { generateFallbackResponse } from "../../ai/engine/fallbackEngine";

export async function askAI(prompt, systemPrompt) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set in environment. Falling back to local response engine.");
    return generateFallbackResponse(prompt);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `${systemPrompt}\n\n${prompt}`,
    });

    if (response?.text) {
      return response.text;
    }
    
    return generateFallbackResponse(prompt);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return generateFallbackResponse(prompt);
  }
}