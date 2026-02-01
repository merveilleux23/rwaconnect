// src/pages/About.jsx
import React from "react";

export default function About({ darkMode }) {
  const sectionClass = darkMode
    ? "bg-[#1E1E2F] text-white py-12"
    : "bg-[#F5F5F5] text-[#1E1E2F] py-12";

  const headingClass = "text-3xl font-bold text-[#2EC4B6] mb-4";
  const textClass = "text-lg mb-6";

  return (
    <div className={sectionClass}>
      <div className="max-w-7xl mx-auto px-6">
        {/* ===== HERO ===== */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#2EC4B6] mb-4">
            About RwaConnect
          </h1>
          <p className="text-xl">
            Connecting talented professionals with amazing opportunities across Rwanda and beyond.
          </p>
        </div>

        {/* ===== OUR MISSION ===== */}
        <div className="mb-12">
          <h2 className={headingClass}>Our Mission</h2>
          <p className={textClass}>
            To empower job seekers by providing a seamless platform for discovering opportunities, applying for jobs, and building careers while helping companies find the right talent.
          </p>
        </div>

        {/* ===== OUR VISION ===== */}
        <div className="mb-12">
          <h2 className={headingClass}>Our Vision</h2>
          <p className={textClass}>
            To become the most trusted and innovative career platform in Rwanda, bridging the gap between talent and opportunity.
          </p>
        </div>

        {/* ===== OUR VALUES ===== */}
        <div className="mb-12">
          <h2 className={headingClass}>Our Core Values</h2>
          <ul className="list-disc list-inside text-lg">
            <li>Integrity and Transparency</li>
            <li>Innovation and Creativity</li>
            <li>Empowerment and Growth</li>
            <li>Collaboration and Teamwork</li>
            <li>Customer Centricity</li>
          </ul>
        </div>

        {/* ===== WHAT WE OFFER ===== */}
        <div className="mb-12">
          <h2 className={headingClass}>What We Offer</h2>
          <ul className="list-disc list-inside text-lg">
            <li>Job listings across multiple industries</li>
            <li>AI-powered job matching</li>
            <li>CV builder & resume tips</li>
            <li>Company profiles & reviews</li>
            <li>Email notifications for job updates</li>
          </ul>
        </div>

        {/* ===== WHY CHOOSE US ===== */}
        <div className="mb-12">
          <h2 className={headingClass}>Why Choose Us</h2>
          <p className={textClass}>
            We combine technology, data, and human touch to ensure the right people find the right opportunities. Our platform is easy to use, reliable, and trusted by thousands of professionals.
          </p>
        </div>

        {/* ===== TEAM ===== */}
        <div className="mb-12">
          <h2 className={headingClass}>Meet Our Team</h2>
          <p className={textClass}>
            A dedicated group of professionals passionate about connecting talent with opportunity.
          </p>
        </div>

        {/* ===== CONTACT US ===== */}
        <div className="mb-12">
          <h2 className={headingClass}>Contact Us</h2>
          <p className={textClass}>
            Have questions or suggestions? Reach out to us at <a href="mailto:support@rwaconnect.com" className="text-[#2EC4B6] underline">support@rwaconnect.com</a>.
          </p>
        </div>

      </div>
    </div>
  );
}
