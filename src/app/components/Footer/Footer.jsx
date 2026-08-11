"use client";

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-slate-800/80 bg-slate-950/90 py-10 text-slate-400 text-xs font-normal">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
        {/* Left Branding */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-200">SmartVisual AI</span>
          <span>•</span>
          <span>Next-Generation AI Multimodal Visual Engine</span>
        </div>

        {/* Center Tech Stack Pills */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
          <span className="rounded-md bg-slate-900 px-2.5 py-1 border border-slate-800">Next.js 16</span>
          <span className="rounded-md bg-slate-900 px-2.5 py-1 border border-slate-800">Three.js</span>
          <span className="rounded-md bg-slate-900 px-2.5 py-1 border border-slate-800">ReactFlow</span>
          <span className="rounded-md bg-slate-900 px-2.5 py-1 border border-slate-800">Plotly</span>
          <span className="rounded-md bg-slate-900 px-2.5 py-1 border border-slate-800">Leaflet</span>
        </div>

        {/* Right Links */}
        <div className="flex items-center gap-4 text-xs font-semibold">
          <a
            href="https://github.com/pdikshit674-cell/Smart-Visual-Learning-"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            GitHub Repository
          </a>
        </div>
      </div>
    </footer>
  );
}
