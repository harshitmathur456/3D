"use client";

export default function Hero() {
  return (
    <section className="text-center max-w-4xl mx-auto pt-10 px-4">
      {/* Top Tagline Pill */}
      <div className="inline-flex items-center gap-2 rounded-full bg-orange-100/90 px-4 py-1.5 text-xs font-semibold text-orange-800 border border-orange-200/80 shadow-sm mb-6">
        <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping"></span>
        <span>Next-Gen Visual Learning & AI Multimodal Engine</span>
      </div>

      {/* Main Title */}
      <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
        Turn Any Question Into <br />
        <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
          Interactive Visual Models
        </span>
      </h1>

      {/* Description */}
      <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
        Ask anything to generate 3D geometry objects, 2D/3D math surface plots, step-by-step process flowcharts, historical event timelines, and world map locations instantly.
      </p>
    </section>
  );
}