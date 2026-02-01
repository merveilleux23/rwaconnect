import { useEffect, useState } from "react";

function App() {
  const [education, setEducation] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Fetch education
    fetch("http://localhost:5000/")
      .then(res => res.json())
      .then(data => setEducation(data.education));

    // Fetch jobs
    fetch("http://localhost:5000/opportunities")
      .then(res => res.json())
      .then(data => setJobs(data.jobs));
  }, []);

  return (
    <div>
      <h1>RwaConnect</h1>

      <h2>Education</h2>
      <ul>
        {education.map((edu) => (
          <li key={edu.id}>{edu.title} - {edu.description}</li>
        ))}
      </ul>

      <h2>Jobs</h2>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>{job.title} - {job.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
