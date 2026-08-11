"use client";

export default function SubjectCards({ onSelectSubject }) {
  const subjects = [
    {
      icon: "📐",
      name: "Mathematics",
      desc: "Plot 2D & 3D multivariable surfaces, parabolas & sine curves",
      sample: "z = sin(x) * cos(y)",
      color: "from-blue-600/20 to-indigo-600/20 border-blue-500/30 text-blue-400",
    },
    {
      icon: "🧪",
      name: "Science & Anatomy",
      desc: "Explore 3D models of human organs, DNA & celestial bodies",
      sample: "Human heart anatomy 3D model",
      color: "from-teal-600/20 to-emerald-600/20 border-teal-500/30 text-teal-400",
    },
    {
      icon: "🧊",
      name: "3D Geometry",
      desc: "Inspect 3D geometric figures (Cube, Cone, Sphere, Torus)",
      sample: "Show me a 3D torus shape",
      color: "from-purple-600/20 to-pink-600/20 border-purple-500/30 text-purple-400",
    },
    {
      icon: "🌿",
      name: "Processes & Flowcharts",
      desc: "Generate animated step-by-step process & algorithm workflows",
      sample: "Photosynthesis process flowchart",
      color: "from-cyan-600/20 to-blue-600/20 border-cyan-500/30 text-cyan-400",
    },
    {
      icon: "📜",
      name: "History & Eras",
      desc: "Visualize chronological event timelines of revolutions & wars",
      sample: "Timeline of World War II",
      color: "from-amber-600/20 to-orange-600/20 border-amber-500/30 text-amber-400",
    },
    {
      icon: "🌍",
      name: "Geography & Maps",
      desc: "Locate cities, landmarks & natural wonders on world map",
      sample: "Where is Mount Everest?",
      color: "from-emerald-600/20 to-teal-600/20 border-emerald-500/30 text-emerald-400",
    },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto my-16 px-4">
      <div className="flex flex-col items-center mb-8 text-center">
        <h3 className="text-2xl font-black text-slate-100 tracking-tight">
          Explore Learning Domains
        </h3>
        <p className="text-sm text-slate-400 mt-1 font-normal">
          Click any domain card to load interactive sample queries
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {subjects.map((item, index) => (
          <div
            key={index}
            onClick={() => onSelectSubject && onSelectSubject(item.sample)}
            className={`group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b ${item.color} bg-slate-900/60 p-6 border backdrop-blur-xl cursor-pointer shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:bg-slate-800/80`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 text-slate-400 border border-slate-800">
                  Interactive
                </span>
              </div>

              <h4 className="text-xl font-bold text-slate-100 group-hover:text-white transition-colors">
                {item.name}
              </h4>

              <p className="mt-2 text-xs text-slate-400 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs font-semibold">
              <span className="text-slate-400 group-hover:text-blue-400 transition-colors">
                Try: &quot;{item.sample}&quot;
              </span>
              <span className="text-blue-500 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}