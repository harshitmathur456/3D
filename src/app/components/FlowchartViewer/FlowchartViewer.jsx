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
    <div className="group relative w-80 rounded-2xl bg-white p-4.5 border border-orange-200 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:shadow-orange-500/10 hover:-translate-y-1">
      {/* Top Connection Point */}
      {!isStart && (
        <Handle
          type="target"
          position={Position.Top}
          isConnectable={isConnectable}
          className="!bg-orange-500 !w-3.5 !h-3.5 !border-2 !border-white shadow-md"
        />
      )}

      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black shadow-md ${
              isStart
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                : isEnd
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                : "bg-gradient-to-r from-orange-500 to-amber-500 text-white"
            }`}
          >
            {data.index + 1}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 font-mono">
            {isStart ? "🚀 Start" : isEnd ? "🏁 Completion" : `Step ${data.index + 1}`}
          </span>
        </div>

        <span className="text-[10px] text-slate-400 font-mono font-semibold">
          {data.index + 1} / {data.total}
        </span>
      </div>

      {/* Step Title */}
      <h4 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
        {data.label}
      </h4>

      {/* Step Description */}
      {data.description && (
        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed font-normal">
          {data.description}
        </p>
      )}

      {/* Bottom Connection Point */}
      {!isEnd && (
        <Handle
          type="source"
          position={Position.Bottom}
          isConnectable={isConnectable}
          className="!bg-orange-500 !w-3.5 !h-3.5 !border-2 !border-white shadow-md"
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
      style: { stroke: "#f97316", strokeWidth: 2.5 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: "#f97316",
      },
    });
  }

  return (
    <div className="mt-8 flex flex-col gap-3 w-full max-w-5xl">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 border border-orange-200 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-800">⚡ Process Flowchart</span>
          <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-mono font-bold text-orange-800 border border-orange-200">
            {steps.length} Steps
          </span>
        </div>
        <span className="text-xs text-slate-500 font-semibold">💡 Drag canvas to pan • Scroll to zoom</span>
      </div>

      {/* Flowchart Canvas Container */}
      <div className="h-[620px] w-full rounded-2xl overflow-hidden bg-[#fffcf8] shadow-xl border border-orange-200 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.25 }}
        >
          <Background variant="dots" gap={24} size={1.5} color="#fed7aa" />
          <Controls className="!bg-white !border-orange-200 !text-slate-800 !rounded-xl overflow-hidden shadow-lg" />
        </ReactFlow>
      </div>
    </div>
  );
}