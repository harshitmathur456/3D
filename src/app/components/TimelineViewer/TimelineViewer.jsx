"use client";

import { useState } from "react";

export default function TimelineViewer({ timeline = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!timeline || timeline.length === 0) return null;

  const currentIdx = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeItem = timeline[currentIdx] || timeline[0];

  return (
    <div className="mt-6 w-full max-w-5xl flex flex-col gap-6 font-sans">
      {/* Top Header & Year Quick Navigation Bar */}
      <div className="flex flex-col gap-3 rounded-2xl bg-white/95 backdrop-blur-xl p-5 border border-orange-200 shadow-xl shadow-orange-500/5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-base font-black text-slate-900 flex items-center gap-2">
              📅 Interactive Timeline Explorer
            </span>
            <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-mono font-bold text-orange-800 border border-orange-200">
              {timeline.length} Key Events
            </span>
          </div>

          <span className="text-xs text-slate-500 font-semibold flex items-center gap-1.5">
            ✨ Hover over any timeline item for detailed historical insights
          </span>
        </div>

        {/* Year Pills Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 no-scrollbar">
          {timeline.map((item, idx) => {
            const isSelected = idx === currentIdx;
            return (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold font-mono transition-all whitespace-nowrap border ${
                  isSelected
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-500 shadow-md shadow-orange-500/20 scale-105"
                    : "bg-white text-slate-700 border-orange-200/80 hover:bg-orange-50 hover:border-orange-300"
                }`}
              >
                <span>📅 {item.year}</span>
                <span className="opacity-80 font-normal">| {item.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Timeline Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Timeline Node Chain */}
        <div className="lg:col-span-7 flex flex-col gap-5 relative pl-2">
          {timeline.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const isActive = activeIndex === index;
            const isHighlighted = isHovered || isActive;

            return (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group flex gap-4 cursor-pointer relative"
              >
                {/* Timeline Node & Connector */}
                <div className="flex flex-col items-center relative">
                  <div
                    className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 shadow-md ${
                      isHighlighted
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 ring-4 ring-orange-300 text-white scale-125 z-10 shadow-orange-500/30"
                        : "bg-white border-2 border-orange-300 text-orange-600 group-hover:border-orange-500 group-hover:scale-110"
                    }`}
                  >
                    {index + 1}
                  </div>

                  {index !== timeline.length - 1 && (
                    <div
                      className={`w-1 rounded-full transition-colors duration-300 my-1 ${
                        isHighlighted ? "bg-orange-400 h-full" : "bg-orange-200/90 h-full"
                      }`}
                    ></div>
                  )}
                </div>

                {/* Event Card */}
                <div
                  className={`rounded-2xl p-5 shadow-lg border transition-all duration-300 w-full relative overflow-hidden ${
                    isHighlighted
                      ? "bg-white border-orange-400 ring-2 ring-orange-400/30 shadow-2xl shadow-orange-500/15 -translate-y-1"
                      : "bg-white/90 border-orange-200/80 hover:border-orange-300 hover:bg-white hover:-translate-y-0.5"
                  }`}
                >
                  {/* Top Highlight Accent */}
                  {isHighlighted && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 animate-pulse"></div>
                  )}

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/90 px-3 py-0.5 text-xs font-mono font-extrabold text-orange-900 border border-orange-200">
                      📅 {item.year}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400 font-mono">
                      Event {index + 1} of {timeline.length}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>

                  <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-orange-600 group-hover:translate-x-1 transition-transform">
                    <span>Hover to inspect details</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Detailed Hover & Click Info Drawer */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="rounded-2xl bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-orange-500/10 p-6 border border-orange-200 shadow-2xl backdrop-blur-xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-orange-200/60 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-orange-700 font-mono flex items-center gap-2">
                🔍 Event Deep Dive
              </span>
              <span className="rounded-full bg-orange-200/70 px-2.5 py-0.5 text-xs font-mono font-bold text-orange-900">
                {activeItem.year}
              </span>
            </div>

            <div>
              <h4 className="text-xl font-black text-slate-900 leading-tight">
                {activeItem.title}
              </h4>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed font-normal bg-white/90 p-3.5 rounded-xl border border-orange-100 shadow-xs">
                {activeItem.description}
              </p>
            </div>

            {/* Historical Context & Impact Box */}
            <div className="flex flex-col gap-3">
              <div className="rounded-xl bg-white p-3.5 border border-orange-100 shadow-xs flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  ⚡ Historical Significance & Impact
                </span>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {activeItem.impact || activeItem.details || `Key historical turning point during ${activeItem.year} that shaped diplomatic, political, and strategic developments.`}
                </p>
              </div>

              {activeItem.keyFigures && (
                <div className="rounded-xl bg-white p-3.5 border border-orange-100 shadow-xs flex flex-col gap-1">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    👥 Key Figures & Nations
                  </span>
                  <p className="text-xs text-slate-600 font-normal">
                    {activeItem.keyFigures}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Navigation */}
            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-orange-200/60">
              <button
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
                className="px-3 py-1 rounded-lg bg-white border border-orange-200 text-slate-700 font-bold hover:bg-orange-50 disabled:opacity-40 transition"
              >
                ← Prev
              </button>
              <span className="font-mono text-[11px]">
                {activeIndex + 1} / {timeline.length}
              </span>
              <button
                disabled={activeIndex === timeline.length - 1}
                onClick={() => setActiveIndex(Math.min(timeline.length - 1, activeIndex + 1))}
                className="px-3 py-1 rounded-lg bg-white border border-orange-200 text-slate-700 font-bold hover:bg-orange-50 disabled:opacity-40 transition"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}