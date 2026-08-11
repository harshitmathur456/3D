"use client";

export default function TimelineViewer({ timeline }) {
  if (!timeline || timeline.length === 0) return null;

  return (
    <div className="mt-8 w-full max-w-4xl flex flex-col gap-6">
      {timeline.map((item, index) => (
        <div key={index} className="flex gap-5">
          {/* Left Timeline Node & Line */}
          <div className="flex flex-col items-center">
            <div className="h-6 w-6 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 ring-4 ring-orange-100 shadow-md"></div>
            {index !== timeline.length - 1 && (
              <div className="h-full w-1 bg-orange-200 rounded-full my-1"></div>
            )}
          </div>

          {/* Right Card */}
          <div className="rounded-2xl bg-white p-6 shadow-xl border border-orange-200 w-full hover:border-orange-400 transition-colors">
            <div className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-mono font-bold text-orange-800 border border-orange-200 mb-2">
              📅 {item.year}
            </div>

            <h3 className="text-xl font-bold text-slate-900 leading-snug">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}