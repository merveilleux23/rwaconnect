import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default function AdminOpportunities({ user, darkMode }) {
  if (!user || user.role !== "admin") return <Navigate to="/" />;

  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
    location: ""
  });

  const bg = darkMode ? "bg-[#1E1E2F] text-[#E0E0E0]" : "bg-[#F5F5F5] text-[#1E1E2F]";
  const card = darkMode ? "bg-[#2A2A3D]" : "bg-[#E5E7EB]";

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/opportunities");
    setItems(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addOpportunity = async () => {
    await axios.post("http://localhost:5000/api/admin/opportunities", form);
    setForm({ title: "", description: "", type: "", location: "" });
    fetchData();
  };

  const deleteOpportunity = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/opportunities/${id}`);
    fetchData();
  };

  return (
    <div className={`${bg} min-h-screen px-6 py-16`}>
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-[#2EC4B6] mb-6">
          Manage Opportunities
        </h1>

        {/* ADD FORM */}
        <div className={`${card} p-6 rounded-lg mb-10`}>
          <input
            placeholder="Title"
            className="w-full p-2 mb-2"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            placeholder="Description"
            className="w-full p-2 mb-2"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            placeholder="Type (Job, Internship, Scholarship)"
            className="w-full p-2 mb-2"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          />
          <input
            placeholder="Location"
            className="w-full p-2 mb-4"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />

          <button
            onClick={addOpportunity}
            className="px-6 py-2 bg-[#2EC4B6] text-white rounded"
          >
            Add Opportunity
          </button>
        </div>

        {/* LIST */}
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((op) => (
            <div key={op.id} className={`${card} p-6 rounded-lg`}>
              <h3 className="text-xl font-bold text-[#2EC4B6]">
                {op.title}
              </h3>
              <p className="mb-2">{op.description}</p>
              <p className="text-sm">
                {op.type} — {op.location}
              </p>

              <button
                onClick={() => deleteOpportunity(op.id)}
                className="mt-4 px-4 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
