"use client";

import React, { useMemo, memo } from "react";
import ReactFlow, {
  Background,
  Controls,
  Handle,
  Position,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

/* ---------------- Custom Minimal Flowchart Step Node ---------------- */

const CustomFlowStepNode = memo(({ data, isConnectable }) => {
  const isStart = data.index === 0;
  const isEnd = data.index === data.total - 1;

  return (
    <div className="group relative w-80 rounded-2xl bg-slate-900/90 p-4.5 border border-slate-800/90 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/60 hover:shadow-cyan-500/20 hover:-translate-y-1">
      {/* Top Connection Point */}
      {!isStart && (
        <Handle
          type="target"
          position={Position.Top}
          isConnectable={isConnectable}
          className="!bg-cyan-400 !w-3.5 !h-3.5 !border-2 !border-slate-900 shadow-md"
        />
      )}

      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black shadow-lg ${
              isStart
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                : isEnd
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
            }`}
          >
            {data.index + 1}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 font-mono">
            {isStart ? "🚀 Start" : isEnd ? "🏁 Completion" : `Step ${data.index + 1}`}
          </span>
        </div>

        <span className="text-[10px] text-slate-500 font-mono">
          {data.index + 1} / {data.total}
        </span>
      </div>

      {/* Step Title */}
      <h4 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors leading-snug">
        {data.label}
      </h4>

      {/* Step Description */}
      {data.description && (
        <p className="mt-1.5 text-xs text-slate-400 leading-relaxed font-normal">
          {data.description}
        </p>
      )}

      {/* Bottom Connection Point */}
      {!isEnd && (
        <Handle
          type="source"
          position={Position.Bottom}
          isConnectable={isConnectable}
          className="!bg-cyan-400 !w-3.5 !h-3.5 !border-2 !border-slate-900 shadow-md"
        />
      )}
    </div>
  );
});

CustomFlowStepNode.displayName = "CustomFlowStepNode";

/* ---------------- Main Flowchart Component ---------------- */

export default function FlowchartViewer({ steps = [] }) {
  const nodeTypes = useMemo(() => ({ customStep: CustomFlowStepNode }), []);

  if (!steps || steps.length === 0) return null;

  const nodes = steps.map((step, index) => ({
    id: `${index + 1}`,
    type: "customStep",
    position: {
      x: 250,
      y: index * 170,
    },
    data: {
      label: step.title,
      description: step.description,
      index,
      total: steps.length,
    },
  }));

  const edges = [];

  for (let i = 0; i < steps.length - 1; i++) {
    edges.push({
      id: `e${i}`,
      source: `${i + 1}`,
      target: `${i + 2}`,
      type: "smoothstep",
      animated: true,
      style: { stroke: "#38bdf8", strokeWidth: 2.5 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: "#38bdf8",
      },
    });
  }

  return (
    <div className="mt-8 flex flex-col gap-3 w-full max-w-5xl">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-900/90 px-4 py-3 backdrop-blur border border-slate-800 shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-200">⚡ Process Flowchart</span>
          <span className="rounded-full bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-semibold text-cyan-400 border border-cyan-500/20">
            {steps.length} Steps
          </span>
        </div>
        <span className="text-xs text-slate-400 font-medium">💡 Drag canvas to pan • Scroll to zoom</span>
      </div>

      {/* Flowchart Canvas Container */}
      <div className="h-[620px] w-full rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-800 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.25 }}
        >
          <Background variant="dots" gap={24} size={1.5} color="#334155" />
          <Controls className="!bg-slate-900/90 !border-slate-800 !text-slate-200 !rounded-xl overflow-hidden shadow-xl" />
        </ReactFlow>
      </div>
    </div>
  );
}