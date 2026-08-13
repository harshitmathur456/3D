"use client";

export default function Navbar({ onReset }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-100/80 bg-white/85 backdrop-blur-xl shadow-sm shadow-orange-500/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        {/* Brand Logo */}
        <div 
          onClick={onReset}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-orange-500 via-amber-500 to-orange-600 text-xl font-black text-white shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
            ⚡
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 group-hover:text-orange-600 transition-colors">
              SmartVisual <span className="text-orange-500">AI</span>
            </h1>
            <p className="text-[11px] font-mono text-slate-500">Visual Learning Engine</p>
          </div>
        </div>

        {/* Feature Badges */}
        <div className="hidden md:flex items-center gap-2">
          <span className="rounded-full bg-orange-100/80 px-3 py-1 text-xs font-semibold text-orange-800 border border-orange-200/60 shadow-sm">
            🧊 3D Models
          </span>
          <span className="rounded-full bg-amber-100/80 px-3 py-1 text-xs font-semibold text-amber-800 border border-amber-200/60 shadow-sm">
            📈 2D/3D Graphs
          </span>
          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 border border-orange-200/60 shadow-sm">
            🌿 Flowcharts
          </span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-200/60 shadow-sm">
            🗺 World Maps
          </span>
          <span className="rounded-full bg-orange-100/60 px-3 py-1 text-xs font-semibold text-orange-800 border border-orange-200/60 shadow-sm">
            📅 Timelines
          </span>
        </div>

      </div>
    </header>
  );
}
