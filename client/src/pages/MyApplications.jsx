import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MyApplications({ user }) {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/my-applications/${user.email}`)
      .then(res => setApps(res.data));
  }, [user.email]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-[#2EC4B6] mb-6">
        My Applications
      </h2>

      {apps.map(app => (
        <div key={app.id} className="p-4 mb-4 bg-[#2A2A3D] rounded">
          <h3 className="text-xl">{app.title}</h3>
          <p>{app.company}</p>
          <p>Status: <b>{app.status}</b></p>
        </div>
      ))}
    </div>
  );
}
