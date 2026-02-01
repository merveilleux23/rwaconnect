import React from "react";

export default function Resources({ darkMode }) {
  return (
    <div className={darkMode ? "bg-[#1E1E2F] text-white min-h-screen" : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen"}>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-[#2EC4B6] mb-6">
          Resources
        </h1>

        <ul className="list-disc pl-6 space-y-3">
          <li>Free learning materials</li>
          <li>Career guides & templates</li>
          <li>Scholarship databases</li>
          <li>Government & NGO programs</li>
        </ul>
      </section>
    </div>
  );
}
