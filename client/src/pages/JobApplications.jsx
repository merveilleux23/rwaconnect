// src/pages/JobApplications.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function JobApplications({ darkMode }) {
  const [applications, setApplications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const loadApplications = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/my-applications/${user.email}`);
      setApplications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user) loadApplications();
  }, [user]);

  return (
    <div className={darkMode ? "bg-[#1E1E2F] text-white min-h-screen p-6" : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen p-6"}>
      <h1 className="text-3xl font-bold mb-6 text-[#2EC4B6]">My Applications</h1>

      {applications.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {applications.map((app) => (
            <div key={app.id} className={darkMode ? "bg-[#2A2A3D] p-4 rounded shadow" : "bg-white p-4 rounded shadow"}>
              <h2 className="text-xl font-bold">{app.title}</h2>
              <p className="mb-1"><strong>Company:</strong> {app.company}</p>
              <p className="mb-1"><strong>Status:</strong> {app.status}</p>
              <p className="mb-1"><strong>Message:</strong> {app.message}</p>
              {app.cv_link && (
                <a href={`http://localhost:5000/uploads/${app.cv_link}`} target="_blank" className="text-[#2EC4B6] underline">
                  View CV
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p>No applications submitted yet</p>
      )}
    </div>
  );
}
