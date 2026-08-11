"use client";

export default function Hero() {
  return (
    <section className="text-center max-w-4xl mx-auto pt-10 px-4">
      {/* Top Tagline Pill */}
      <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-blue-400 border border-slate-800 shadow-md mb-6">
        <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
        <span>Next-Gen Visual Learning & AI Multimodal Engine</span>
      </div>

      {/* Main Title */}
      <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
        Turn Any Question Into <br />
        <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
          Interactive Visual Models
        </span>
      </h1>

      {/* Description */}
      <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
        Ask anything to generate 3D geometry objects, 2D/3D math surface plots, step-by-step process flowcharts, historical event timelines, and world map locations instantly.
      </p>
    </section>
  );
}