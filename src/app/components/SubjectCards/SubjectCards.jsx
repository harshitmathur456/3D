export default function SubjectCards() {

    const subjects = [
      "📐 Mathematics",
      "🧪 Science",
      "📜 History",
      "🌍 Geography",
      "🧊 3D Geometry",
      "🤖 AI Tutor"
    ];
  
    return (
      <div className="grid grid-cols-3 gap-6 mt-16">
        {subjects.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg rounded-xl px-10 py-8 text-white text-xl cursor-pointer hover:bg-blue-600 transition duration-300 shadow-lg"
          >
            {item}
          </div>
        ))}
      </div>
    );
  }