export function detectIntent(query = "") {
    const text = query.toLowerCase().trim();

    // Check if query is a math equation or math plotting request
    const hasMathSymbols = /[=^+\-*\/]|sin|cos|tan|log|sqrt|x\^|y\^|z\^/i.test(text);
    const hasVariables = text.includes("x") || text.includes("y") || text.includes("z");
    const isMathExpr = (hasMathSymbols && hasVariables);

    if (
        isMathExpr ||
        text.includes("graph") ||
        text.includes("plot") ||
        text.includes("equation") ||
        text.includes("formula") ||
        text.includes("parabola") ||
        text.includes("hyperbola") ||
        text.includes("sine wave") ||
        text.includes("cosine wave")
    ) {
        return "GRAPH";
    }

    if (
        text.includes("map") ||
        text.includes("location") ||
        text.includes("where is") ||
        text.includes("where located") ||
        text.includes("country") ||
        text.includes("capital of")
    ) {
        return "MAP";
    }

    if (
        text.includes("timeline") ||
        text.includes("history of") ||
        text.includes("chronology") ||
        text.includes("historical events") ||
        text.includes("world war") ||
        text.includes("revolution")
    ) {
        return "TIMELINE";
    }

    if (
        text.includes("flowchart") ||
        text.includes("process of") ||
        text.includes("steps of") ||
        text.includes("algorithm") ||
        text.includes("water cycle") ||
        text.includes("photosynthesis") ||
        text.includes("sorting algorithm") ||
        text.includes("workflow")
    ) {
        return "FLOWCHART";
    }

    if (
        text.includes("3d") ||
        text.includes("model") ||
        text.includes("cube") ||
        text.includes("sphere") ||
        text.includes("cone") ||
        text.includes("cylinder") ||
        text.includes("pyramid") ||
        text.includes("torus") ||
        text.includes("prism") ||
        text.includes("octahedron") ||
        text.includes("heart") ||
        text.includes("brain") ||
        text.includes("earth") ||
        text.includes("atom") ||
        text.includes("dna") ||
        text.includes("geometry")
    ) {
        return "3D";
    }

    return "AUTO";
}