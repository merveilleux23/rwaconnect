import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", company: "", location: "", description: "" });
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/jobs", form);
      setSuccess("Job added successfully!");
      setForm({ title: "", company: "", location: "", description: "" });
      loadJobs();
    } catch (err) {
      console.error(err);
      alert("Failed to add job");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Admin – Manage Jobs</h1>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
        <input
          type="text"
          placeholder="Job Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          className="w-full border p-2 mb-2"
          required
        />
        <input
          type="text"
          placeholder="Company"
          value={form.company}
          onChange={e => setForm({ ...form, company: e.target.value })}
          className="w-full border p-2 mb-2"
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={e => setForm({ ...form, location: e.target.value })}
          className="w-full border p-2 mb-2"
          required
        />
        <textarea
          placeholder="Job Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          className="w-full border p-2 mb-2"
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">Add Job</button>
      </form>

      {success && <p className="text-green-600 mb-4">{success}</p>}

      <h2 className="text-2xl font-bold mb-2">Current Jobs</h2>
      {jobs.map(job => (
        <div key={job.id} className="border p-3 rounded bg-white mb-2">
          <h3 className="font-bold">{job.title}</h3>
          <p>{job.company} - {job.location}</p>
          <p>{job.description}</p>
        </div>
      ))}
    </div>
  );
}
