"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { evaluate, parse } from "mathjs";
import ThreeDGraphViewer from "./ThreeDGraphViewer";

const Plot = dynamic(
  () => import("react-plotly.js"),
  {
    ssr: false,
    loading: () => (
      <div className="mt-8 rounded-xl bg-slate-900/80 p-8 text-slate-300 text-center border border-slate-800">
        📈 Loading 2D Graph Engine...
      </div>
    ),
  }
);

/**
 * Clean & normalize math equations for evaluation
 */
function cleanExpression(eq) {
  let exprStr = eq.trim();

  // Strip left hand side e.g. "z =", "y =", "f(x) =", "f(x,y) =", "z(x,y) ="
  const eqMatch = exprStr.match(/^\s*([a-zA-Z](?:\([a-zA-Z\s,]*\))?)\s*=\s*(.*)$/);
  if (eqMatch) {
    exprStr = eqMatch[2].trim();
  } else if (exprStr.includes("=") && !exprStr.includes("==")) {
    // e.g. x^2 + y^2 = 25 -> (x^2 + y^2) - (25)
    const parts = exprStr.split("=");
    exprStr = `(${parts[0].trim()}) - (${parts[1].trim()})`;
  }

  // Replace unicode powers e.g. x² -> x^2
  exprStr = exprStr
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/⁴/g, "^4");

  return exprStr;
}

export default function GraphViewer({ equation }) {
  const [viewMode, setViewMode] = useState("BOTH"); // Default to showing BOTH 3D and 2D graphs
  const [yLevel, setYLevel] = useState(0); // Y level for 2D slice if equation contains y

  // Evaluate data for 2D Line plot (Single normal 2D scatter line plot)
  const plot2DData = useMemo(() => {
    if (!equation) return { hasY: false, data: [], error: "No equation" };

    try {
      const exprStr = cleanExpression(equation);
      const parsedNode = parse(exprStr);
      const compiled = parsedNode.compile();

      // Check if equation uses variable 'y'
      const symbols = new Set(
        parsedNode.filter((n) => n.isSymbolNode).map((n) => n.name)
      );

      const hasY = symbols.has("y");

      const xValues = [];
      const yValues = [];

      for (let i = -10; i <= 10; i += 0.1) {
        const xVal = Number(i.toFixed(2));
        xValues.push(xVal);
        let val = 0;
        try {
          val = compiled.evaluate({ x: xVal, y: Number(yLevel) || 0 });
        } catch (e) {
          val = null;
        }
        if (isNaN(val) || !isFinite(val)) val = null;
        yValues.push(val);
      }

      return {
        hasY,
        data: [
          {
            x: xValues,
            y: yValues,
            type: "scatter",
            mode: "lines",
            line: { width: 3.5, color: "#3b82f6" },
            name: equation,
          },
        ],
        error: null,
      };
    } catch (err) {
      console.error("2D Plot Parsing Error:", err);
      return { hasY: false, data: [], error: err.message };
    }
  }, [equation, yLevel]);

  if (!equation) return null;

  const render2DPlot = () => (
    plot2DData.error ? (
      <div className="rounded-xl bg-red-100 p-8 text-center text-red-700 border border-red-200 font-mono">
        ❌ Invalid Equation: {plot2DData.error}
      </div>
    ) : (
      <div className="rounded-2xl bg-white p-5 shadow-xl border border-orange-200 overflow-hidden">
        <Plot
          data={plot2DData.data}
          layout={{
            autosize: true,
            height: 550,
            title: {
              text: `2D Line Plot for ${equation}`,
              font: { size: 18, color: "#0f172a" },
            },
            xaxis: {
              title: "X Axis",
              zeroline: true,
              zerolinecolor: "#cbd5e1",
              gridcolor: "#f1f5f9",
              tickfont: { color: "#334155" },
              titlefont: { color: "#475569" },
            },
            yaxis: {
              title: "Y / Height Axis",
              zeroline: true,
              zerolinecolor: "#cbd5e1",
              gridcolor: "#f1f5f9",
              tickfont: { color: "#334155" },
              titlefont: { color: "#475569" },
            },
            paper_bgcolor: "#ffffff",
            plot_bgcolor: "#fffbf7",
          }}
          config={{
            responsive: true,
            displaylogo: false,
          }}
          style={{
            width: "100%",
          }}
        />
      </div>
    )
  );

  return (
    <div className="mt-8 w-full max-w-6xl">
      {/* Dimension & Control Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-3.5 border border-orange-200 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-800">Graph Mode:</span>
          <span className="text-xs text-slate-500 font-mono font-semibold">
            ({plot2DData.hasY ? "Multivariable Function" : "Single Variable Function"})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Y Level Input if equation uses variable Y */}
          {(viewMode === "2D" || viewMode === "BOTH") && plot2DData.hasY && (
            <div className="flex items-center gap-2 bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-200 text-xs">
              <span className="text-orange-900 font-semibold">Constant Y Value (2D):</span>
              <input
                type="number"
                step="1"
                value={yLevel}
                onChange={(e) => setYLevel(e.target.value)}
                className="w-14 rounded bg-white px-2 py-0.5 text-slate-900 border border-orange-300 focus:outline-none text-xs font-mono text-center font-bold"
              />
            </div>
          )}

          <div className="flex items-center gap-1.5 bg-orange-50 p-1 rounded-lg border border-orange-200 text-xs font-bold">
            <button
              onClick={() => setViewMode("BOTH")}
              className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 transition cursor-pointer ${
                viewMode === "BOTH"
                  ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-md"
                  : "text-slate-600 hover:text-orange-700"
              }`}
            >
              🌗 Both (3D + 2D)
            </button>
            <button
              onClick={() => setViewMode("3D")}
              className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 transition cursor-pointer ${
                viewMode === "3D"
                  ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-md"
                  : "text-slate-600 hover:text-orange-700"
              }`}
            >
              🧊 3D Graph Only
            </button>
            <button
              onClick={() => setViewMode("2D")}
              className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 transition cursor-pointer ${
                viewMode === "2D"
                  ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-md"
                  : "text-slate-600 hover:text-orange-700"
              }`}
            >
              📈 2D Line Plot Only
            </button>
          </div>
        </div>
      </div>

      {/* Render View Mode */}
      {viewMode === "BOTH" ? (
        <div className="flex flex-col gap-8 w-full">
          <div className="w-full">
            <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              🧊 Interactive 3D Surface Graph
            </h3>
            <ThreeDGraphViewer equation={equation} />
          </div>

          <div className="w-full">
            <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              📈 2D Line Plot Graph
            </h3>
            {render2DPlot()}
          </div>
        </div>
      ) : viewMode === "3D" ? (
        <ThreeDGraphViewer equation={equation} />
      ) : (
        render2DPlot()
      )}
    </div>
  );
}