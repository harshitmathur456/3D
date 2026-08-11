"use client";

import VisualizationRouter from "../VisualizationRouter/VisualizationRouter";
import responseParser from "../../utils/responseParser";
import { useState } from "react";
import VisualizationButton from "../VisualizationButton/VisualizationButton";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showVisualization, setShowVisualization] = useState(true);

  const handleAskAI = async () => {
    if (!query.trim()) {
      alert("Please enter a question.");
      return;
    }

    setLoading(true);
    setShowVisualization(true);

    setReply({
      title: "Thinking...",
      subject: "AI Engine",
      visualization: "None",
      explanation: "🤖 Processing your query and generating intelligent response & visual model...",
    });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: query,
        }),
      });

      const data = await res.json();

      if (data.success) {
        try {
          const parsed = responseParser(data.reply, query);
          console.log("AI Reply:", parsed);
          setReply(parsed);
          setShowVisualization(true);
        } catch (err) {
          console.error("JSON Parse Error:", err);

          setReply({
            title: "AI Response",
            subject: "General",
            visualization: "Text",
            explanation: data.reply,
          });
        }
      } else {
        setReply({
          title: "Error",
          subject: "System",
          visualization: "None",
          explanation: data.error,
        });
      }
    } catch (error) {
      console.error(error);

      setReply({
        title: "Error",
        subject: "System",
        visualization: "None",
        explanation: "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 flex flex-col items-center gap-6 w-full px-4 max-w-5xl">
      <div className="flex w-full max-w-2xl gap-3">
        <input
          type="text"
          placeholder="Ask anything (e.g. 'y = sin(x)*cos(y)', 'human heart', 'photosynthesis', 'world war 2', 'paris')..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
          className="w-full rounded-xl bg-slate-900/90 border border-slate-800 p-4 text-lg text-white shadow-xl outline-none focus:border-blue-500 transition placeholder:text-slate-500"
        />

        <button
          onClick={handleAskAI}
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3 text-lg font-bold text-white shadow-lg transition-all hover:from-blue-500 hover:to-indigo-500 hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {loading ? "Asking..." : "Ask AI"}
        </button>
      </div>

      {reply && (
        <div className="mt-4 w-full rounded-2xl bg-slate-900/80 backdrop-blur-xl p-8 text-white shadow-2xl border border-slate-800/80 flex flex-col items-start">
          <div className="flex flex-wrap items-center justify-between gap-4 w-full mb-4">
            <h2 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              📘 {reply.title}
            </h2>

            <div className="flex items-center gap-2">
              {reply.subject && (
                <span className="rounded-full bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-400 border border-blue-500/20">
                  📚 {reply.subject}
                </span>
              )}
              {reply.visualization && reply.visualization !== "None" && (
                <span className="rounded-full bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-400 border border-purple-500/20">
                  🎨 {reply.visualization} Mode
                </span>
              )}
            </div>
          </div>

          <hr className="mb-6 border-slate-800 w-full" />

          <p className="leading-relaxed text-slate-300 text-base font-normal whitespace-pre-line">
            {reply.explanation}
          </p>

          <VisualizationButton
            type={reply.visualization}
            isOpen={showVisualization}
            onClick={() => setShowVisualization(!showVisualization)}
          />

          {showVisualization && (
            <div className="w-full flex justify-center mt-2">
              <VisualizationRouter reply={reply} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}