export function detectSubject(query) {

    const text = query.toLowerCase();

    if (
        text.includes("cube") ||
        text.includes("triangle") ||
        text.includes("equation") ||
        text.includes("graph") ||
        text.includes("plot") ||
        /[=^+\-*\/]|sin|cos|tan|log|sqrt/i.test(text)
    ) {
        return "📐 Mathematics / 3D Geometry";
    }

    if (
        text.includes("photosynthesis") ||
        text.includes("cell") ||
        text.includes("heart")
    ) {
        return "🧪 Science";
    }

    if (
        text.includes("panipat") ||
        text.includes("battle") ||
        text.includes("ashoka")
    ) {
        return "📜 History";
    }

    if (
        text.includes("india") ||
        text.includes("river") ||
        text.includes("mountain")
    ) {
        return "🌍 Geography";
    }

    return "🤖 General AI";
}