// src/pages/Admin.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Admin({ darkMode }) {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", company: "", location: "", description: "" });
  const [message, setMessage] = useState("");

  // Load jobs
  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  // Add new job
  const handleAddJob = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/jobs", form);
      setMessage("Job added successfully!");
      setForm({ title: "", company: "", location: "", description: "" });
      loadJobs();
    } catch (err) {
      console.error(err);
      setMessage("Failed to add job.");
    }
  };

  const cardClass = darkMode
    ? "p-4 bg-[#2A2A3D] rounded shadow text-white"
    : "p-4 bg-white rounded shadow text-[#1E1E2F]";

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-[#2EC4B6] mb-6">Admin Panel - Job Management</h2>

      {message && <p className="mb-4 text-[#2EC4B6]">{message}</p>}

      {/* Add Job Form */}
      <div className={cardClass + " mb-8"}>
        <h3 className="text-2xl font-bold mb-4">Add New Job</h3>
        <form onSubmit={handleAddJob} className="space-y-3">
          <input
            type="text"
            placeholder="Job Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full p-2 rounded border border-gray-300 focus:outline-none"
            required
          />
          <input
            type="text"
            placeholder="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="w-full p-2 rounded border border-gray-300 focus:outline-none"
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full p-2 rounded border border-gray-300 focus:outline-none"
            required
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-2 rounded border border-gray-300 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-[#2EC4B6] text-white rounded hover:bg-[#1AA397] transition"
          >
            Add Job
          </button>
        </form>
      </div>

      {/* Jobs Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#2A2A3D] text-white">
              <th className="p-2">Title</th>
              <th className="p-2">Company</th>
              <th className="p-2">Location</th>
              <th className="p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-b">
                <td className="p-2">{job.title}</td>
                <td className="p-2">{job.company}</td>
                <td className="p-2">{job.location}</td>
                <td className="p-2">{job.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
