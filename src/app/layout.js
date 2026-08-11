import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Smart Visual Learning Engine | AI 3D, Graphs, Flowcharts & Maps",
  description: "Next-generation AI learning engine that turns any question into interactive 3D models, 2D/3D math graphs, process flowcharts, historical timelines, and world maps.",
  keywords: ["AI Learning Engine", "3D Models", "Math Graphs", "Flowchart Generator", "Interactive World Map", "Educational AI"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full dark antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
