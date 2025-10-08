import React from 'react'
import { Link } from 'react-router-dom'

function Programs() {
 const programList = [
    {
      title: "Pre-Nursery",
      description:
        "A warm introduction to learning where toddlers explore through play, music, and movement. We focus on social and emotional development.",
      image:
        "",
    },
    {
      title: "Nursery",
      description:
        "Children build early literacy, numeracy, and creative skills through stories, fun activities, and hands-on experiments.",
      image:
        "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "LKG (Lower Kindergarten)",
      description:
        "Structured learning with interactive methods that prepare children for foundational academics while keeping play at the core.",
      image:
        "",
    },
    {
      title: "UKG (Upper Kindergarten)",
      description:
        "Focus on confidence-building, problem-solving, and creativity to get children ready for primary school education.",
      image:
        "",
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
        <h1 className="text-center text-3xl sm:text-5xl font-bold text-teal-600 mb-12">
          Our Programs
        </h1>

        {/* Grid of Program Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programList.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-6 flex flex-col items-center">
                <h2 className="text-xl font-semibold text-teal-600 mb-2">
                  {program.title}
                </h2>
                <p className="text-gray-700 text-sm text-center">
                  {program.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Programs