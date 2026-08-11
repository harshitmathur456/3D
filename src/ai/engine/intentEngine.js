export function detectIntent(query = "") {
    const text = query.toLowerCase().trim();

    // Check if query is a math equation (contains variables + math symbols/operators/functions)
    const hasMathSymbols = /[=^+\-*\/]|sin|cos|tan|log|sqrt|x\^|y\^|z\^/i.test(text);
    const hasVariables = text.includes("x") || text.includes("y") || text.includes("z");
    const isMathExpr = (hasMathSymbols && hasVariables) || /^[a-z0-9\s=\+\-\*\/\^\(\)]+$/i.test(text) && text.length > 2;

    if (
        isMathExpr ||
        text.includes("draw") ||
        text.includes("graph") ||
        text.includes("plot") ||
        text.includes("equation") ||
        text.includes("formula") ||
        text.includes("parabola")
    ) {
        return "GRAPH";
    }

    if (
        text.includes("map") ||
        text.includes("location") ||
        text.includes("where")
    ) {
        return "MAP";
    }

    if (
        text.includes("timeline") ||
        text.includes("history")
    ) {
        return "TIMELINE";
    }

    if (
        text.includes("cube") ||
        text.includes("sphere") ||
        text.includes("cone") ||
        text.includes("cylinder") ||
        text.includes("pyramid")
    ) {
        return "3D";
    }

    return "AUTO";
}