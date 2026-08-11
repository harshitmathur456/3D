"use client";

export default function SubjectCards({ onSelectSubject }) {
  const subjects = [
    {
      icon: "📐",
      name: "Mathematics",
      desc: "Plot 2D & 3D multivariable surfaces, parabolas & sine curves",
      sample: "z = sin(x) * cos(y)",
      color: "from-orange-50/80 to-amber-50/80 border-orange-200/80 text-orange-700",
    },
    {
      icon: "🧪",
      name: "Science & Anatomy",
      desc: "Explore 3D models of human organs, DNA & celestial bodies",
      sample: "Human heart anatomy 3D model",
      color: "from-amber-50/80 to-orange-50/80 border-amber-200/80 text-amber-800",
    },
    {
      icon: "🧊",
      name: "3D Geometry",
      desc: "Inspect 3D geometric figures (Cube, Cone, Sphere, Torus)",
      sample: "Show me a 3D torus shape",
      color: "from-orange-100/60 to-amber-100/60 border-orange-200/80 text-orange-800",
    },
    {
      icon: "🌿",
      name: "Processes & Flowcharts",
      desc: "Generate animated step-by-step process & algorithm workflows",
      sample: "Photosynthesis process flowchart",
      color: "from-emerald-50/80 to-teal-50/80 border-emerald-200/80 text-emerald-800",
    },
    {
      icon: "📜",
      name: "History & Eras",
      desc: "Visualize chronological event timelines of revolutions & wars",
      sample: "Timeline of World War II",
      color: "from-amber-50/90 to-orange-50/90 border-amber-200/80 text-amber-900",
    },
    {
      icon: "🌍",
      name: "Geography & Maps",
      desc: "Locate cities, landmarks & natural wonders on world map",
      sample: "Where is Mount Everest?",
      color: "from-orange-50/80 to-emerald-50/80 border-orange-200/80 text-orange-800",
    },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto my-16 px-4">
      <div className="flex flex-col items-center mb-8 text-center">
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">
          Explore Learning Domains
        </h3>
        <p className="text-sm text-slate-600 mt-1 font-normal">
          Click any domain card to load interactive sample queries
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {subjects.map((item, index) => (
          <div
            key={index}
            onClick={() => onSelectSubject && onSelectSubject(item.sample)}
            className={`group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b ${item.color} bg-white/95 p-6 border backdrop-blur-xl cursor-pointer shadow-xl shadow-orange-500/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-orange-500/15 hover:border-orange-400`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 text-orange-800 border border-orange-200/80 font-bold shadow-xs">
                  Interactive
                </span>
              </div>

              <h4 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                {item.name}
              </h4>

              <p className="mt-2 text-xs text-slate-600 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between pt-3 border-t border-orange-200/60 text-xs font-semibold">
              <span className="text-slate-600 group-hover:text-orange-600 transition-colors">
                Try: &quot;{item.sample}&quot;
              </span>
              <span className="text-orange-500 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}