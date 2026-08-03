export default function responseParser(aiResponse) {
    let parsed;
  
    try {
      parsed = JSON.parse(aiResponse);
    } catch (error) {
      return {
        subject: "General",
        title: "AI Response",
        visualization: "Text",
        model: "",
        explanation: aiResponse,
        flowchart: [],
      };
    }
  
    return {
      subject: parsed.subject || "General",
      title: parsed.title || "Untitled",
      visualization: parsed.visualization || "Text",
      model: parsed.model || "",
      explanation: parsed.explanation || "No explanation available.",
      flowchart: Array.isArray(parsed.flowchart)
        ? parsed.flowchart
        : [],
    };
  }