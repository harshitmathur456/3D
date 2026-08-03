"use client";

import React from "react";
import ReactFlow, {
  Background,
  Controls,
} from "reactflow";
import "reactflow/dist/style.css";

export default function FlowchartViewer({ steps = [] }) {

  if (!steps || steps.length === 0) return null;

  const nodes = steps.map((step, index) => ({
    id: `${index + 1}`,
    position: {
      x: 250,
      y: index * 120,
    },
    data: {
      label: step.title,
      description: step.description,
    },
  }));

  const edges = [];

  for (let i = 0; i < steps.length - 1; i++) {
    edges.push({
      id: `e${i}`,
      source: `${i + 1}`,
      target: `${i + 2}`,
      animated: true,
    });
  }

  return (
    <div className="mt-8 h-[650px] w-[1000px] rounded-2xl overflow-hidden bg-white">

      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>

    </div>
  );
}