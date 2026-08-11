"use client";

export default function TimelineViewer({ timeline }) {

  if (!timeline || timeline.length === 0) return null;

  return (

    <div className="mt-10 w-[900px]">

      {timeline.map((item, index) => (

        <div
          key={index}
          className="flex gap-6 mb-10"
        >

          {/* Left */}

          <div className="flex flex-col items-center">

            <div className="h-6 w-6 rounded-full bg-blue-500"></div>

            {index !== timeline.length - 1 && (

              <div className="h-28 w-1 bg-blue-500"></div>

            )}

          </div>

          {/* Right */}

          <div className="rounded-xl bg-white/10 p-5 backdrop-blur-lg shadow-lg w-full">

            <h2 className="text-2xl font-bold text-white">

              {item.year}

            </h2>

            <h3 className="mt-2 text-xl font-semibold text-blue-300">

              {item.title}

            </h3>

            <p className="mt-3 text-gray-300 leading-7">

              {item.description}

            </p>

          </div>

        </div>

      ))}

    </div>

  );

}