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

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-mono font-semibold text-emerald-700 border border-emerald-200/80 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            AI Engine Online
          </div>

          <a
            href="https://github.com/pdikshit674-cell/Smart-Visual-Learning-"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-700 border border-orange-200 shadow-sm transition hover:bg-orange-50 hover:text-orange-600 hover:border-orange-400"
          >
            <svg className="h-4 w-4 fill-current text-slate-800" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub Repo
          </a>
        </div>
      </div>
    </header>
  );
}
