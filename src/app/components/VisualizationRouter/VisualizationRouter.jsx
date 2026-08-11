"use client";

import dynamic from "next/dynamic";

import registry from "../VisualizationRegistry/VisualizationRegistry";

function detectIntent(reply) {
  const visualization =
    reply?.visualization?.trim() || "";

  return visualization;
}

export default function VisualizationRouter({ reply }) {

  if (!reply) return null;

  const intent = detectIntent(reply);

  const Viewer = registry[intent];

  if (!Viewer) return null;

  switch (intent) {

    case "Flowchart":
      return (
        <Viewer
          steps={reply.flowchart}
        />
      );

    case "3D":
      return (
        <Viewer
  model={reply.model}
  asset={reply.asset}
/>
      );

    case "Map":
      return (
        <Viewer
          location={reply.location}
        />
      );

    case "Timeline":
      return (
        <Viewer
          timeline={reply.timeline}
        />
      );
      case "Graph":
  return (
    <Viewer
      equation={reply.equation}
    />
  );

    default:
      return null;
  }
}