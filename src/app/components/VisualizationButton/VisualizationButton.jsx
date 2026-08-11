export default function VisualizationButton({ type, onClick, isOpen }) {
    if (!type || type === "Text" || type === "None") return null;
  
    let buttonText = "";
  
    if (type === "Flowchart") {
      buttonText = isOpen ? "🌿 Hide Flowchart" : "🌿 View Flowchart";
    } else if (type === "3D") {
      buttonText = isOpen ? "🧊 Hide 3D Model" : "🧊 Open 3D Model";
    } else if (type === "Map") {
      buttonText = isOpen ? "🗺 Hide Map" : "🗺 Open Interactive Map";
    } else if (type === "Timeline") {
      buttonText = isOpen ? "📅 Hide Timeline" : "📅 View Timeline";
    } else if (type === "Graph") {
      buttonText = isOpen ? "📈 Hide Graph" : "📈 View Interactive 2D & 3D Graph";
    }
  
    return (
      <button
        onClick={onClick}
        className="mt-6 flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:from-orange-600 hover:to-amber-600 hover:scale-105 active:scale-95 cursor-pointer"
      >
        {buttonText}
      </button>
    );
}