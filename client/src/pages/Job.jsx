import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Jobs({ darkMode }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6 text-[#2EC4B6]">
        Available Jobs
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map(job => (
          <div key={job.id} className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-xl font-bold">{job.title}</h2>
            <p className="text-gray-600">{job.company}</p>
            <p className="mt-2">{job.description.slice(0, 100)}...</p>

            <Link
              to={`/jobs/${job.id}`}
              className="inline-block mt-4 text-[#2EC4B6] font-semibold"
            >
              View & Apply →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
