import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ApplyJob({ darkMode }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    cv_link: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitApplication = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/apply", {
        job_id: id,
        ...form
      });
      alert("Application sent successfully");
      navigate("/jobs");
    } catch {
      alert("Failed to submit application");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-[#2EC4B6] mb-6">
        Apply for Job
      </h2>

      <form onSubmit={submitApplication} className="space-y-4">
        <input
          name="name"
          placeholder="Your Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 rounded text-black"
        />

        <input
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded text-black"
        />

        <input
          name="cv_link"
          placeholder="CV link (Google Drive, Dropbox, etc)"
          value={form.cv_link}
          onChange={handleChange}
          className="w-full p-3 rounded text-black"
        />

        <textarea
          name="message"
          placeholder="Short message (optional)"
          value={form.message}
          onChange={handleChange}
          rows="4"
          className="w-full p-3 rounded text-black"
        />

        <button className="bg-[#2EC4B6] text-white px-6 py-3 rounded">
          Submit Application
        </button>
      </form>
    </div>
  );
}
