// src/pages/Opportunities.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Opportunities({ darkMode }) {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [message, setMessage] = useState("");

  // Load jobs from backend
  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch jobs.");
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  // Apply for job
  const handleApply = async (e) => {
    e.preventDefault();
    if (!selectedJob) return;

    try {
      await axios.post("http://localhost:5000/api/apply", {
        job_id: selectedJob.id,
        ...form,
      });
      setMessage("Application submitted successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setMessage("Failed to submit application.");
    }
  };

  const cardClass = darkMode
    ? "p-4 bg-[#2A2A3D] rounded shadow text-white"
    : "p-4 bg-white rounded shadow text-[#1E1E2F]";

  return (
    <div className="max-w-7xl mx-auto">
      {/* ================= HERO SECTION ================= */}
      {/* ================= HERO SECTION ================= */}
<div
  className="w-full h-64 md:h-96 bg-cover bg-center rounded-b-md mb-12 flex items-center justify-center"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1581090700227-2a1fcf8d64bb?auto=format&fit=crop&w=1470&q=80')`,
  }}
>
  <h1 className="text-4xl md:text-5xl font-bold text-white text-center shadow-lg px-4">
    Explore Career Opportunities
  </h1>
</div>


      <div className="p-6">
        <h2 className="text-3xl font-bold text-[#2EC4B6] mb-6">Available Jobs</h2>

        {message && <p className="mb-4 text-center text-[#2EC4B6]">{message}</p>}

        {/* Jobs List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {jobs.length === 0 ? (
            <p>No jobs available at the moment.</p>
          ) : (
            jobs.map((job) => (
              <div key={job.id} className={cardClass}>
                <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                <p className="mb-1">
                  <strong>Company:</strong> {job.company}
                </p>
                <p className="mb-1">
                  <strong>Location:</strong> {job.location}
                </p>
                <p className="mb-2 text-sm">{job.description.substring(0, 100)}...</p>
                <button
                  className="px-3 py-1 bg-[#2EC4B6] text-white rounded hover:bg-[#1AA397] transition"
                  onClick={() => setSelectedJob(job)}
                >
                  Apply
                </button>
              </div>
            ))
          )}
        </div>

        {/* Application Form */}
        {selectedJob && (
          <div className={cardClass}>
            <h3 className="text-2xl font-bold mb-4">
              Apply for: {selectedJob.title}
            </h3>
            <form onSubmit={handleApply} className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-2 rounded border border-gray-300 focus:outline-none"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-2 rounded border border-gray-300 focus:outline-none"
                required
              />
              <textarea
                placeholder="Your Message / Cover Letter"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full p-2 rounded border border-gray-300 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#2EC4B6] text-white rounded hover:bg-[#1AA397] transition"
              >
                Submit Application
              </button>
              <button
                type="button"
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition ml-2"
                onClick={() => setSelectedJob(null)}
              >
                Cancel
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
