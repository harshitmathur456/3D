export default function responseParser(aiResponse, userQuery = "") {
  let parsed;

  try {
    parsed = JSON.parse(aiResponse);
  } catch (error) {
    parsed = {
      subject: "Mathematics",
      title: userQuery || "Equation Graph",
      visualization: "Graph",
      equation: userQuery,
      explanation: aiResponse,
    };
  }

  let visualization = parsed.visualization || "Text";
  let equation = parsed.equation || "";

  // Auto-fill equation if missing but query contains mathematical expression
  if (!equation && userQuery) {
    const isMathExpr = /[=^+\-*\/]|sin|cos|tan|log|sqrt/i.test(userQuery);
    if (isMathExpr) {
      equation = userQuery;
      visualization = "Graph";
    }
  } else if (equation) {
    visualization = "Graph";
  }

  return {
    subject: parsed.subject || "Mathematics",
    title: parsed.title || "Math Graph",
    visualization: visualization,
    model: parsed.model || "",
    asset: parsed.asset || "",
    location: parsed.location || "",
    equation: equation,
    explanation: parsed.explanation || "Interactive 3D surface and 2D line plot graph.",
    flowchart: Array.isArray(parsed.flowchart) ? parsed.flowchart : [],
    timeline: Array.isArray(parsed.timeline) ? parsed.timeline : [],
  };
}