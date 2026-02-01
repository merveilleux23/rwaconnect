import React from "react";

export default function Contact({ darkMode }) {
  return (
    <div className={darkMode ? "bg-[#1E1E2F] text-white min-h-screen" : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen"}>
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-[#2EC4B6] mb-6">
          Contact Us
        </h1>

        <p className="mb-6">
          Have questions, ideas, or partnerships? Reach out.
        </p>

        <p>Email: support@rwaconnect.rw</p>
        <p>Location: Rwanda</p>
      </section>
    </div>
  );
}
