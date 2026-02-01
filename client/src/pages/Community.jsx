import React from "react";

export default function Community({ darkMode }) {
  return (
    <div className={darkMode ? "bg-[#1E1E2F] text-white min-h-screen" : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen"}>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-[#2EC4B6] mb-6">
          Community & Mentorship
        </h1>

        <p className="mb-6">
          RwaConnect is more than a platform — it is a community.
        </p>

        <p>
          We connect learners, professionals, mentors, and leaders to share
          knowledge, guidance, and opportunities.
        </p>
      </section>
    </div>
  );
}
