import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function askAI(prompt, systemPrompt) {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
      contents: `${systemPrompt}

User Question:

${prompt}`,
    });

    return response.text;

  } catch (error) {
    console.error(error);

    throw new Error("AI Service Failed");
  }
}