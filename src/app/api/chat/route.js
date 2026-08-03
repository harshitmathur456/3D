import systemPrompt from "../../utils/systemPrompt";
import { askAI } from "../../services/aiService";

export async function POST(request) {
  try {
    const { prompt } = await request.json();

    const reply = await askAI(prompt, systemPrompt);

    return Response.json({
      success: true,
      reply,
    });

  } catch (error) {
    console.error("AI Route Error:", error);

    return Response.json({
      success: false,
      error: error.message || "Something went wrong",
    });
  }
}