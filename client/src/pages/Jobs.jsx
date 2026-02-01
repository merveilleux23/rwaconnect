import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs")
      .then(res => setJobs(res.data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-[#2EC4B6] mb-6">
        Available Jobs
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map(job => (
          <div key={job.id} className="p-5 rounded bg-[#2A2A3D]">
            <h3 className="text-xl font-bold">{job.title}</h3>
            <p>{job.company} – {job.location}</p>
            <Link
              to={`/apply/${job.id}`}
              className="text-[#2EC4B6] mt-2 inline-block"
            >
              Apply →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
