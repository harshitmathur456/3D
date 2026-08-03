"use client";

import VisualizationRouter from "../VisualizationRouter/VisualizationRouter";
import responseParser from "../../utils/responseParser";
import { useState } from "react";
import VisualizationButton from "../VisualizationButton/VisualizationButton";

export default function SearchBar() {
  const [query, setQuery] = useState("");
const [reply, setReply] = useState(null);

const [showVisualization, setShowVisualization] = useState(false);

  const handleAskAI = async () => {
    setShowVisualization(false);

    if (!query.trim()) {
      alert("Please enter a question.");
      return;
    }

    setReply({
      title: "Thinking...",
      subject: "",
      visualization: "",
      explanation: "🤖 AI is thinking...",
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
          const parsed = responseParser(data.reply);
          console.log("AI Parsed Response:", parsed);
          setReply(parsed);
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
    }
  };

  return (
    <div className="mt-12 flex flex-col items-center gap-6">

      <input
        type="text"
        placeholder="Ask anything..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-[650px] rounded-xl bg-white p-4 text-lg text-black shadow-xl outline-none"
      />

      <button
        onClick={handleAskAI}
        className="rounded-xl bg-blue-600 px-8 py-3 text-lg text-white transition hover:bg-blue-700"
      >
        Ask AI
      </button>

      {reply && (
        <div className="mt-8 w-[750px] rounded-2xl bg-white/10 backdrop-blur-lg p-6 text-white shadow-xl">

          <h2 className="mb-5 text-3xl font-bold">
            📘 {reply.title}
          </h2>

          <div className="mb-3 text-lg">
            <span className="font-bold">📚 Subject :</span> {reply.subject}
          </div>

          <div className="mb-5 text-lg">
            <span className="font-bold">🎨 Visualization :</span>{" "}
            {reply.visualization}
          </div>

          <hr className="mb-5 border-white/20" />

          <p className="leading-8 text-gray-200">
            {reply.explanation}
          </p>
          <VisualizationButton
          type={reply.visualization}
        onClick={() => setShowVisualization(true)}
      />
        {showVisualization && (
        <VisualizationRouter
        reply={reply}
      />
         )}

        </div>
      )}
    </div>
  );
}