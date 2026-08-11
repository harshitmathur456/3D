"use client";

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-orange-100/90 bg-white/80 py-10 text-slate-600 text-xs font-normal shadow-xs">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
        {/* Left Branding */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900">SmartVisual AI</span>
          <span>•</span>
          <span>Next-Generation AI Multimodal Visual Engine</span>
        </div>

        {/* Center Tech Stack Pills */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-600">
          <span className="rounded-md bg-orange-50/80 px-2.5 py-1 border border-orange-200/60 font-medium">Next.js 16</span>
          <span className="rounded-md bg-orange-50/80 px-2.5 py-1 border border-orange-200/60 font-medium">Three.js</span>
          <span className="rounded-md bg-orange-50/80 px-2.5 py-1 border border-orange-200/60 font-medium">ReactFlow</span>
          <span className="rounded-md bg-orange-50/80 px-2.5 py-1 border border-orange-200/60 font-medium">Plotly</span>
          <span className="rounded-md bg-orange-50/80 px-2.5 py-1 border border-orange-200/60 font-medium">Leaflet</span>
        </div>

        {/* Right Links */}
        <div className="flex items-center gap-4 text-xs font-bold text-orange-600 hover:text-orange-700">
          <a
            href="https://github.com/pdikshit674-cell/Smart-Visual-Learning-"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline transition"
          >
            GitHub Repository
          </a>
        </div>
      </div>
    </footer>
  );
}
