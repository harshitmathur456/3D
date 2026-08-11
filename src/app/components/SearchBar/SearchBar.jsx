"use client";

import VisualizationRouter from "../VisualizationRouter/VisualizationRouter";
import responseParser from "../../utils/responseParser";
import { useState, useEffect } from "react";
import VisualizationButton from "../VisualizationButton/VisualizationButton";

const samplePrompts = [
  { label: "📈 Math Surface Graph", query: "z = sin(x) * cos(y)" },
  { label: "🧊 3D Geometry Cone", query: "Show me a 3D cone" },
  { label: "🫀 Human Heart 3D", query: "Human heart anatomy 3D model" },
  { label: "🌿 Photosynthesis Process", query: "How does Photosynthesis work?" },
  { label: "📅 World War II Timeline", query: "Timeline of World War II" },
  { label: "🗺 Paris World Map", query: "Where is Paris located?" },
];

export default function SearchBar({ activeQuery, onQueryHandled }) {
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showVisualization, setShowVisualization] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (activeQuery) {
      setQuery(activeQuery);
      handleAskAI(activeQuery);
      if (onQueryHandled) onQueryHandled();
    }
  }, [activeQuery]);

  const handleAskAI = async (searchPrompt) => {
    const promptToSubmit = searchPrompt || query;

    if (!promptToSubmit.trim()) {
      alert("Please enter a question.");
      return;
    }

    setLoading(true);
    setShowVisualization(true);
    setCopied(false);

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
          prompt: promptToSubmit,
        }),
      });

      const data = await res.json();

      if (data.success) {
        try {
          const parsed = responseParser(data.reply, promptToSubmit);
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
        explanation: "Something went wrong. Please check connection.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setQuery("");
    setReply(null);
    setCopied(false);
  };

  const handleCopyExplanation = () => {
    if (!reply?.explanation) return;
    navigator.clipboard.writeText(`${reply.title}\n\n${reply.explanation}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Speech recognition is not supported in this browser. Please type your query.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      handleAskAI(transcript);
    };

    recognition.start();
  };

  return (
    <div className="mt-8 flex flex-col items-center gap-6 w-full px-4 max-w-5xl">
      {/* Search Input Bar with Action Buttons */}
      <div className="flex flex-col gap-3 w-full max-w-3xl">
        <div className="relative flex items-center w-full shadow-xl shadow-orange-500/5 rounded-2xl bg-white/95 border border-orange-200/90 focus-within:border-orange-500 transition-all p-2">
          {/* Search Icon */}
          <span className="pl-3 text-orange-500 text-xl">🔍</span>

          <input
            type="text"
            placeholder="Ask anything (e.g. 'y = sin(x)*cos(y)', 'human heart', 'photosynthesis', 'world war 2', 'paris')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
            className="w-full bg-transparent px-3 py-3 text-base sm:text-lg text-slate-900 outline-none placeholder:text-slate-400 font-normal"
          />

          {/* Voice Input Button */}
          <button
            type="button"
            onClick={handleVoiceInput}
            title="Voice Search"
            className={`p-2.5 rounded-xl transition text-lg ${
              isListening
                ? "bg-red-100 text-red-600 animate-pulse border border-red-300"
                : "text-slate-400 hover:text-orange-600 hover:bg-orange-50"
            }`}
          >
            🎙️
          </button>

          {/* Clear Button */}
          {query && (
            <button
              type="button"
              onClick={handleClear}
              title="Clear Search"
              className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-orange-50 rounded-xl transition text-sm"
            >
              ✕
            </button>
          )}

          {/* Submit Button */}
          <button
            onClick={() => handleAskAI()}
            disabled={loading}
            className="ml-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 px-6 py-3 text-sm sm:text-base font-bold text-white shadow-lg shadow-orange-500/25 transition-all hover:from-orange-600 hover:to-amber-600 hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                Asking...
              </>
            ) : (
              <>Ask AI ✨</>
            )}
          </button>
        </div>

        {/* Preset Prompt Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <span className="text-xs font-semibold text-slate-500 font-mono mr-1">Try Examples:</span>
          {samplePrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(item.query);
                handleAskAI(item.query);
              }}
              className="rounded-full bg-white hover:bg-orange-50 px-3 py-1 text-xs font-semibold text-slate-700 hover:text-orange-700 border border-orange-200/80 hover:border-orange-400 shadow-xs transition-all hover:scale-105"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Answer & Visualizer Container */}
      {reply && (
        <div className="mt-4 w-full rounded-2xl bg-white/95 backdrop-blur-2xl p-6 sm:p-8 text-slate-900 shadow-2xl shadow-orange-500/10 border border-orange-150 flex flex-col items-start transition-all">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 w-full mb-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-3">
              📘 {reply.title}
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {reply.subject && (
                <span className="rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold text-orange-800 border border-orange-200">
                  📚 {reply.subject}
                </span>
              )}
              {reply.visualization && reply.visualization !== "None" && (
                <span className="rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-800 border border-amber-200">
                  🎨 {reply.visualization} Mode
                </span>
              )}

              {/* Copy Button */}
              <button
                onClick={handleCopyExplanation}
                className="flex items-center gap-1.5 rounded-lg bg-orange-100/80 hover:bg-orange-200 px-3 py-1 text-xs font-bold text-orange-900 border border-orange-200 transition"
              >
                {copied ? "✓ Copied!" : "📋 Copy Text"}
              </button>
            </div>
          </div>

          <hr className="mb-6 border-orange-100 w-full" />

          {/* Explanation Text */}
          <div className="leading-relaxed text-slate-800 text-base font-normal whitespace-pre-line bg-orange-50/60 p-5 rounded-xl border border-orange-100/90 w-full mb-4 shadow-inner">
            {reply.explanation}
          </div>

          {/* Toggle Visualization Button */}
          <VisualizationButton
            type={reply.visualization}
            isOpen={showVisualization}
            onClick={() => setShowVisualization(!showVisualization)}
          />

          {/* Visualization Canvas */}
          {showVisualization && (
            <div className="w-full flex justify-center mt-4">
              <VisualizationRouter reply={reply} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}