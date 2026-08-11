export default function VisualizationButton({ type, onClick }) {

    if (!type || type === "Text") return null;
  
    let buttonText = "";
  
    if (type === "Flowchart") {
      buttonText = "🌿 View Flowchart";
    }
  
    if (type === "3D") {
      buttonText = "🧊 Open 3D Model";
    }
  
    if (type === "Map") {
      buttonText = "🗺 Open Interactive Map";
    }
    if (type === "Timeline") {
        buttonText = "📅 View Timeline";
      }
  
    return (
  
      <button
        onClick={onClick}
        className="mt-6 rounded-xl bg-green-600 px-6 py-3 text-lg font-semibold text-white transition hover:bg-green-700"
      >
  
        {buttonText}
  
      </button>
  
    );
  
  }