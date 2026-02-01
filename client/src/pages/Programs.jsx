import React from "react";

export default function Programs({ darkMode }) {
  return (
    <div className={darkMode ? "bg-[#1E1E2F] text-white min-h-screen" : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen"}>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-[#2EC4B6] mb-10">
          Our Programs
        </h1>

        <div className="space-y-10">
          <div>
            <h2 className="text-2xl font-semibold mb-2">🎓 Education Support</h2>
            <p>
              Scholarships, online courses, exam preparation resources, and
              digital skills programs.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">💼 Career Development</h2>
            <p>
              CV writing, interview preparation, internships, and job-matching
              services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">🚀 Entrepreneurship</h2>
            <p>
              Startup guidance, funding opportunities, business mentorship, and
              innovation support.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">🤝 Mentorship</h2>
            <p>
              Connect with professionals, alumni, and industry leaders across
              Rwanda and beyond.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
