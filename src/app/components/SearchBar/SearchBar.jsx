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

  // If query passed from subject card selection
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
        <div className="relative flex items-center w-full shadow-2xl rounded-2xl bg-slate-900/90 border border-slate-800 focus-within:border-blue-500/80 transition-all p-2">
          {/* Search Icon */}
          <span className="pl-3 text-slate-400 text-xl">🔍</span>

          <input
            type="text"
            placeholder="Ask anything (e.g. 'y = sin(x)*cos(y)', 'human heart', 'photosynthesis', 'world war 2', 'paris')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
            className="w-full bg-transparent px-3 py-3 text-base sm:text-lg text-white outline-none placeholder:text-slate-500 font-normal"
          />

          {/* Voice Input Button */}
          <button
            type="button"
            onClick={handleVoiceInput}
            title="Voice Search"
            className={`p-2.5 rounded-xl transition text-lg ${
              isListening
                ? "bg-red-500/20 text-red-400 animate-pulse border border-red-500/30"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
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
              className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition text-sm"
            >
              ✕
            </button>
          )}

          {/* Submit Button */}
          <button
            onClick={() => handleAskAI()}
            disabled={loading}
            className="ml-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 px-6 py-3 text-sm sm:text-base font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-blue-500 hover:to-cyan-400 hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center gap-2"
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
          <span className="text-xs font-semibold text-slate-400 font-mono mr-1">Try Examples:</span>
          {samplePrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(item.query);
                handleAskAI(item.query);
              }}
              className="rounded-full bg-slate-900/90 hover:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300 hover:text-white border border-slate-800 hover:border-blue-500/40 transition-all hover:scale-105"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Answer & Visualizer Container */}
      {reply && (
        <div className="mt-4 w-full rounded-2xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 text-white shadow-2xl border border-slate-800 flex flex-col items-start transition-all">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 w-full mb-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-100 flex items-center gap-3">
              📘 {reply.title}
            </h2>

            <div className="flex flex-wrap items-center gap-2">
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

              {/* Copy Button */}
              <button
                onClick={handleCopyExplanation}
                className="flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 px-3 py-1 text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 transition"
              >
                {copied ? "✓ Copied!" : "📋 Copy Text"}
              </button>
            </div>
          </div>

          <hr className="mb-6 border-slate-800 w-full" />

          {/* Explanation Text */}
          <div className="leading-relaxed text-slate-300 text-base font-normal whitespace-pre-line bg-slate-950/60 p-5 rounded-xl border border-slate-800/80 w-full mb-4 shadow-inner">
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