export default function responseParser(aiResponse, userQuery = "") {
  let parsed;

  let cleanText = (aiResponse || "").trim();
  
  // Extract JSON if wrapped in markdown code fence
  if (cleanText.includes("```")) {
    cleanText = cleanText.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
  }

  try {
    parsed = JSON.parse(cleanText);
  } catch (error) {
    parsed = {
      subject: "General",
      title: userQuery || "Visual Explanation",
      visualization: "Text",
      explanation: aiResponse,
    };
  }

  let visualization = parsed.visualization || "Text";
  let equation = parsed.equation || "";
  let model = parsed.model || "";
  let asset = parsed.asset || "";
  let location = parsed.location || "";
  const queryLower = (userQuery || "").toLowerCase();

  // Geometry & 3D object auto-detection if visualization wasn't explicitly set
  const geoShapes = ["cube", "sphere", "cylinder", "cone", "pyramid", "torus", "prism", "octahedron"];
  const matchedShape = geoShapes.find((shape) => queryLower.includes(shape));

  if (matchedShape && (visualization === "Text" || !visualization || visualization === "AUTO")) {
    visualization = "3D";
    model = matchedShape;
  }

  // Math equation auto-detection
  if (!equation && userQuery) {
    const isMathExpr = /[=^+\-*\/]|sin|cos|tan|log|sqrt|x\^|y\^/i.test(userQuery);
    if (isMathExpr) {
      equation = userQuery;
      visualization = "Graph";
    }
  } else if (equation && (visualization === "Text" || !visualization)) {
    visualization = "Graph";
  }

  // Location fallback
  if (!location && (queryLower.includes("map") || queryLower.includes("where is") || queryLower.includes("location"))) {
    if (visualization === "Text") visualization = "Map";
    location = userQuery;
  }

  return {
    subject: parsed.subject || "General",
    title: parsed.title || userQuery || "Visual Learning",
    visualization: visualization,
    model: model,
    asset: asset,
    location: location,
    equation: equation,
    explanation: parsed.explanation || (typeof aiResponse === "string" ? aiResponse : "Here is the visual explanation for your request."),
    flowchart: Array.isArray(parsed.flowchart) ? parsed.flowchart : [],
    timeline: Array.isArray(parsed.timeline) ? parsed.timeline : [],
  };
}