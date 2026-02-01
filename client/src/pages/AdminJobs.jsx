import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", company: "", location: "", description: "" });
  const [message, setMessage] = useState("");

  // Load all jobs
  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch jobs");
    }
  };

  // Add a new job
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/jobs", form);
      setMessage("Job added successfully!");
      setForm({ title: "", company: "", location: "", description: "" });
      loadJobs();
    } catch (err) {
      console.error(err);
      alert("Failed to add job");
    }
  };

  return (
    <div>
      <h1>Admin – Manage Jobs</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Job Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          required
        />
        <br />
        <input
          type="text"
          placeholder="Company"
          value={form.company}
          onChange={e => setForm({ ...form, company: e.target.value })}
          required
        />
        <br />
        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={e => setForm({ ...form, location: e.target.value })}
          required
        />
        <br />
        <textarea
          placeholder="Job Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          required
        />
        <br />
        <button type="submit">Add Job</button>
      </form>

      {message && <p>{message}</p>}

      <h2>Current Jobs</h2>
      {jobs.length === 0 ? (
        <p>No jobs yet.</p>
      ) : (
        jobs.map(job => (
          <div key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.company} - {job.location}</p>
            <p>{job.description}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}
