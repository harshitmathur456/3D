import { askAI } from "../../services/aiService";
import systemPrompt from "../../utils/systemPrompt";
import { detectIntent } from "../../../ai/engine/intentEngine";

export async function POST(request) {
  try {
    const { prompt } = await request.json();

    const intent = detectIntent(prompt);

console.log("Detected Intent:", intent);

const enhancedPrompt = `

User Intent:

${intent}

User Question:

${prompt}

`;

const reply = await askAI(
    enhancedPrompt,
    systemPrompt
);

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