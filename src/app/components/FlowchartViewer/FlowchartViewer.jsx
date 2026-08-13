"use client";

import React, { useMemo, useState, memo } from "react";
import ReactFlow, {
  Background,
  Controls,
  Handle,
  Position,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

/* ---------------- Custom Interactive Flowchart Node ---------------- */

const CustomFlowStepNode = memo(({ data, isConnectable }) => {
  const isStart = data.index === 0;
  const isEnd = data.index === data.total - 1;
  const isSelected = data.selectedStep === data.index;

  return (
    <div
      onClick={() => data.onSelectStep(data.index)}
      onMouseEnter={() => data.onHoverStep(data.index)}
      onMouseLeave={() => data.onHoverStep(null)}
      className={`group relative w-80 rounded-2xl p-5 border transition-all duration-300 cursor-pointer backdrop-blur-xl ${
        isSelected
          ? "bg-white border-orange-500 ring-4 ring-orange-400/30 shadow-2xl shadow-orange-500/20 scale-105 -translate-y-1"
          : "bg-white/95 border-orange-200 shadow-xl hover:border-orange-400 hover:shadow-orange-500/10 hover:-translate-y-1"
      }`}
    >
      {/* Active Selection Top Accent */}
      {isSelected && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-t-2xl animate-pulse"></div>
      )}

      {/* Top Connection Point */}
      {!isStart && (
        <Handle
          type="target"
          position={Position.Top}
          isConnectable={isConnectable}
          className="!bg-orange-500 !w-4 !h-4 !border-2 !border-white shadow-md"
        />
      )}

      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black shadow-md transition-transform group-hover:scale-110 ${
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
            {isStart ? "🚀 Start Step" : isEnd ? "🏁 Final Output" : `Step ${data.index + 1}`}
          </span>
        </div>

        <span className="text-[10px] text-slate-400 font-mono font-semibold bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100">
          {data.index + 1} of {data.total}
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

      {/* Hover prompt */}
      <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-orange-600 opacity-90 group-hover:opacity-100">
        <span>Hover / Click for insights</span>
        <span>→</span>
      </div>

      {/* Bottom Connection Point */}
      {!isEnd && (
        <Handle
          type="source"
          position={Position.Bottom}
          isConnectable={isConnectable}
          className="!bg-orange-500 !w-4 !h-4 !border-2 !border-white shadow-md"
        />
      )}
    </div>
  );
});

CustomFlowStepNode.displayName = "CustomFlowStepNode";

/* ---------------- Main Flowchart Component ---------------- */

export default function FlowchartViewer({ steps = [] }) {
  const [selectedStep, setSelectedStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState(null);

  const nodeTypes = useMemo(() => ({ customStep: CustomFlowStepNode }), []);

  if (!steps || steps.length === 0) return null;

  const currentStepIdx = hoveredStep !== null ? hoveredStep : selectedStep;
  const activeStep = steps[currentStepIdx] || steps[0];

  const nodes = steps.map((step, index) => ({
    id: `${index + 1}`,
    type: "customStep",
    position: {
      x: 250,
      y: index * 180,
    },
    data: {
      label: step.title,
      description: step.description,
      index,
      total: steps.length,
      selectedStep: currentStepIdx,
      onSelectStep: (idx) => setSelectedStep(idx),
      onHoverStep: (idx) => setHoveredStep(idx),
    },
  }));

  const edges = [];

  for (let i = 0; i < steps.length - 1; i++) {
    const isEdgeActive = i === currentStepIdx || i === currentStepIdx - 1;
    edges.push({
      id: `e${i}`,
      source: `${i + 1}`,
      target: `${i + 2}`,
      type: "smoothstep",
      animated: true,
      style: {
        stroke: isEdgeActive ? "#f97316" : "#fed7aa",
        strokeWidth: isEdgeActive ? 3.5 : 2.5,
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: isEdgeActive ? "#f97316" : "#fb923c",
      },
    });
  }

  return (
    <div className="mt-6 flex flex-col gap-5 w-full max-w-5xl font-sans">
      {/* Top Controller Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 backdrop-blur-xl px-5 py-4 border border-orange-200 shadow-xl shadow-orange-500/5">
        <div className="flex items-center gap-3">
          <span className="text-base font-black text-slate-900 flex items-center gap-2">
            ⚡ Interactive Process Flowchart
          </span>
          <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-mono font-bold text-orange-800 border border-orange-200">
            {steps.length} Steps Sequence
          </span>
        </div>

        {/* Step Navigation Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {steps.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedStep(idx)}
              onMouseEnter={() => setHoveredStep(idx)}
              onMouseLeave={() => setHoveredStep(null)}
              className={`h-7 px-3 rounded-lg text-xs font-bold font-mono transition-all border ${
                idx === currentStepIdx
                  ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20 scale-105"
                  : "bg-orange-50 text-slate-700 border-orange-200 hover:bg-orange-100"
              }`}
            >
              Step {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Flowchart & Info Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ReactFlow Canvas Container (8 cols) */}
        <div className="lg:col-span-8 h-[600px] w-full rounded-2xl overflow-hidden bg-[#fffcf8] shadow-2xl border border-orange-200 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.3 }}
          >
            <Background variant="dots" gap={24} size={1.5} color="#fed7aa" />
            <Controls className="!bg-white !border-orange-200 !text-slate-800 !rounded-xl overflow-hidden shadow-lg" />
          </ReactFlow>
        </div>

        {/* Interactive Step Info Drawer (4 cols) */}
        <div className="lg:col-span-4 sticky top-24">
          <div className="rounded-2xl bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-orange-500/10 p-5 border border-orange-200 shadow-2xl backdrop-blur-xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-orange-200/60 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-orange-700 font-mono flex items-center gap-1.5">
                🔍 Step Details & Analysis
              </span>
              <span className="rounded-full bg-orange-200/70 px-2.5 py-0.5 text-xs font-mono font-bold text-orange-900">
                Step {currentStepIdx + 1} / {steps.length}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-orange-600 font-mono uppercase tracking-wider">
                {currentStepIdx === 0 ? "🚀 Start Step" : currentStepIdx === steps.length - 1 ? "🏁 Final Output" : "⚡ Process Step"}
              </span>
              <h4 className="text-lg font-black text-slate-900 leading-tight mt-1">
                {activeStep.title}
              </h4>
              <p className="mt-2.5 text-xs text-slate-700 leading-relaxed font-normal bg-white/90 p-3.5 rounded-xl border border-orange-100 shadow-xs">
                {activeStep.description || "Detailed explanation of the process step execution and operational parameters."}
              </p>
            </div>

            {/* Extra Info Box */}
            <div className="rounded-xl bg-white p-3.5 border border-orange-100 shadow-xs flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                💡 Key Insights & Implementation
              </span>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {activeStep.details || `In step ${currentStepIdx + 1}, the system processes input parameters to transition state cleanly towards completion.`}
              </p>
            </div>

            {/* Prev / Next controls */}
            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-orange-200/60">
              <button
                disabled={selectedStep === 0}
                onClick={() => setSelectedStep(Math.max(0, selectedStep - 1))}
                className="px-3 py-1 rounded-lg bg-white border border-orange-200 text-slate-700 font-bold hover:bg-orange-50 disabled:opacity-40 transition"
              >
                ← Prev Step
              </button>
              <span className="font-mono text-[11px]">
                {selectedStep + 1} / {steps.length}
              </span>
              <button
                disabled={selectedStep === steps.length - 1}
                onClick={() => setSelectedStep(Math.min(steps.length - 1, selectedStep + 1))}
                className="px-3 py-1 rounded-lg bg-white border border-orange-200 text-slate-700 font-bold hover:bg-orange-50 disabled:opacity-40 transition"
              >
                Next Step →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}