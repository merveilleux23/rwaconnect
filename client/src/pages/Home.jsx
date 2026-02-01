// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home({ darkMode }) {
  const [jobs, setJobs] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);

  // New hero images
  const heroImages = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1551836022-4b1b3f7e3c8b?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1565372912591-0f07a8f0b04f?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1601597117475-b4f270c3b62a?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1591696331115-d1c71e0b64d4?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1531497865143-5c5b13a7c7d0?auto=format&fit=crop&w=1470&q=80"
  ];

  // Change hero image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Load latest jobs
  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data.slice(0, 5)); // latest 5 jobs
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const cardClass = darkMode
    ? "p-4 bg-[#2A2A3D] rounded shadow text-white"
    : "p-4 bg-white rounded shadow text-[#1E1E2F]";

  const sectionTitle = "text-3xl font-bold text-[#2EC4B6] mb-6";

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <section
        className="h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-center text-white relative"
        style={{ backgroundImage: `url('${heroImages[heroIndex]}')` }}
      >
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to RwaConnect</h1>
          <p className="mb-6 text-lg md:text-xl">
            Find your dream job and connect with top opportunities
          </p>
          <Link
            to="/opportunities"
            className="px-6 py-3 bg-[#2EC4B6] text-white rounded hover:bg-[#1AA397] transition"
          >
            Explore Jobs
          </Link>
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="mt-12 px-6">
        <h2 className={sectionTitle}>Latest Job Opportunities</h2>

        {jobs.length === 0 ? (
          <p>No job opportunities available at the moment.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div key={job.id} className={cardClass}>
                <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                <p className="mb-1">
                  <strong>Company:</strong> {job.company}
                </p>
                <p className="mb-1">
                  <strong>Location:</strong> {job.location}
                </p>
                <p className="mb-2 text-sm">{job.description.substring(0, 100)}...</p>
                <Link
                  to="/opportunities"
                  className="px-3 py-1 bg-[#2EC4B6] text-white rounded hover:bg-[#1AA397] transition"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="mt-12 px-6">
        <h2 className={sectionTitle}>What We Offer</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className={cardClass}>
            <h3 className="font-bold mb-2">Verified Companies</h3>
            <p>We partner only with trusted companies to give you real opportunities.</p>
          </div>
          <div className={cardClass}>
            <h3 className="font-bold mb-2">Fast Application</h3>
            <p>Apply with just a few clicks and track your application easily.</p>
          </div>
          <div className={cardClass}>
            <h3 className="font-bold mb-2">Career Growth</h3>
            <p>Access top programs and resources to help you grow professionally.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mt-12 px-6 mb-12 text-center">
        <h2 className="text-3xl font-bold text-[#2EC4B6] mb-4">
          Ready to take the next step?
        </h2>
        <Link
          to="/opportunities"
          className="px-6 py-3 bg-[#2EC4B6] text-white rounded hover:bg-[#1AA397] transition"
        >
          Browse All Jobs
        </Link>
      </section>
    </div>
  );
}
