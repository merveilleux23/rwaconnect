import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/jobs/${id}`)
      .then(res => res.json())
      .then(data => setJob(data));
  }, [id]);

  if (!job) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6">
      <h1 className="text-3xl font-bold">{job.title}</h1>
      <p className="text-gray-600">{job.company}</p>
      <p className="mt-4">{job.description}</p>

      <Link
        to={`/apply/${job.id}`}
        className="inline-block mt-6 bg-[#2EC4B6] text-white px-6 py-3 rounded"
      >
        Apply for this job
      </Link>
    </div>
  );
}
