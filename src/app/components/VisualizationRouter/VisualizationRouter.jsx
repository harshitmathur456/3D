"use client";

import FlowchartViewer from "../FlowchartViewer/FlowchartViewer";
import ThreeDViewer from "../ThreeDViewer/ThreeDViewer";

function detectIntent(reply) {
  const visualization =
    reply?.visualization?.toLowerCase().trim() || "";

  switch (visualization) {

    case "flowchart":
      return "FLOWCHART";

    case "3d":
      return "THREED";

    case "map":
      return "MAP";

    case "timeline":
      return "TIMELINE";

    case "image":
      return "IMAGE";

    default:
      return "TEXT";
  }
}

export default function VisualizationRouter({ reply }) {

  if (!reply) return null;

  const intent = detectIntent(reply);

  switch (intent) {

    case "FLOWCHART":
      return (
        <FlowchartViewer
          steps={reply.flowchart}
        />
      );

    case "THREED":
      return (
        <ThreeDViewer
          model={reply.model}
        />
      );

    case "MAP":
      return (
        <div className="mt-8 rounded-xl bg-white/10 p-8 text-white text-xl">
          🗺 Interactive Map Viewer Coming Soon
        </div>
      );

    case "TIMELINE":
      return (
        <div className="mt-8 rounded-xl bg-white/10 p-8 text-white text-xl">
          📅 Timeline Viewer Coming Soon
        </div>
      );

    default:
      return null;

  }

}