"use client";

import FlowchartViewer from "../FlowchartViewer/FlowchartViewer";
import ThreeDViewer from "../ThreeDViewer/ThreeDViewer";

export default function VisualizationRouter({ reply }) {

  if (!reply) return null;

  switch (reply.visualization) {

    case "Flowchart":
      return (
        <FlowchartViewer
          steps={reply.flowchart}
        />
      );

    case "3D":
      return (
        <ThreeDViewer
          model={reply.model}
        />
      );

    case "Map":
      return (
        <div className="mt-8 rounded-xl bg-white/10 p-8 text-white text-xl">
          🗺 Interactive Map Coming Soon
        </div>
      );

    default:
      return null;
  }
}