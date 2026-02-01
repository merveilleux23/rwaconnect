// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard({ darkMode }) {
  const [apps, setApps] = useState([]);
  const [stats, setStats] = useState({ users: 0, jobs: 0, applications: 0 });
  const [loading, setLoading] = useState(true);

  // Load applications
  const loadApplications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/applications");
      setApps(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Load stats
  const loadStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await loadApplications();
      await loadStats();
      setLoading(false);
    };
    fetchData();
  }, []);

  // Approve/Reject application
  const updateStatus = async (id, status, email) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/application/${id}`, { status, email });
      await loadApplications();
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  const tableClass = "w-full border-collapse";
  const thClass = "p-2 bg-[#2A2A3D] text-white text-left";
  const tdClass = "p-2 border-b";

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-[#2EC4B6] mb-6">Admin Dashboard</h2>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 bg-[#2A2A3D] rounded">
          <h3 className="text-white mb-2">Total Users</h3>
          <p className="text-4xl text-white">{stats.users}</p>
        </div>
        <div className="p-6 bg-[#2A2A3D] rounded">
          <h3 className="text-white mb-2">Total Jobs</h3>
          <p className="text-4xl text-white">{stats.jobs}</p>
        </div>
        <div className="p-6 bg-[#2A2A3D] rounded">
          <h3 className="text-white mb-2">Applications</h3>
          <p className="text-4xl text-white">{stats.applications}</p>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead>
            <tr>
              <th className={thClass}>Job</th>
              <th className={thClass}>Applicant</th>
              <th className={thClass}>Email</th>
              <th className={thClass}>CV</th>
              <th className={thClass}>Message</th>
              <th className={thClass}>Status</th>
              <th className={thClass}>Action</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((app) => (
              <tr key={app.id}>
                <td className={tdClass}>{app.title}</td>
                <td className={tdClass}>{app.name}</td>
                <td className={tdClass}>{app.email}</td>
                <td className={tdClass}>
                  {app.cv_link ? (
                    <a
                      href={`http://localhost:5000/uploads/${app.cv_link}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#2EC4B6] underline"
                    >
                      View
                    </a>
                  ) : (
                    "N/A"
                  )}
                </td>
                <td className={tdClass}>{app.message}</td>
                <td className={tdClass}>{app.status || "Pending"}</td>
                <td className={tdClass + " space-x-2"}>
                  <button
                    onClick={() => updateStatus(app.id, "approved", app.email)}
                    className="px-3 py-1 bg-green-600 text-white rounded"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(app.id, "rejected", app.email)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
