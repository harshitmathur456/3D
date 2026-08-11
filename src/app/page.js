"use client";

import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import SearchBar from "./components/SearchBar/SearchBar";
import SubjectCards from "./components/SubjectCards/SubjectCards";
import Footer from "./components/Footer/Footer";

export default function Home() {
  const [activeQuery, setActiveQuery] = useState("");

  const handleSelectSubjectPrompt = (sampleQuery) => {
    setActiveQuery(sampleQuery);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const handleReset = () => {
    setActiveQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50/70 via-amber-50/30 to-[#fffcf8] text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar onReset={handleReset} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-start py-8">
        <Hero />
        <SearchBar
          activeQuery={activeQuery}
          onQueryHandled={() => setActiveQuery("")}
        />
        <SubjectCards onSelectSubject={handleSelectSubjectPrompt} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}