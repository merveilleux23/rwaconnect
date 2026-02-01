import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register({ darkMode }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    age: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("http://localhost:5000/api/register", form);
      setSuccess(res.data.message);
      setForm({ name: "", email: "", password: "", role: "student", age: "" });

      // Optional: redirect after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className={darkMode ? "bg-[#1E1E2F] text-white min-h-screen flex items-center justify-center transition-colors duration-500" 
                             : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen flex items-center justify-center transition-colors duration-500"}>
      <form onSubmit={handleRegister} className={darkMode ? "bg-[#2A2A3D] p-8 rounded-lg shadow-lg w-full max-w-md" 
                                                           : "bg-white p-8 rounded-lg shadow-lg w-full max-w-md"}>
        <h2 className="text-2xl font-bold mb-6 text-[#2EC4B6] text-center">Register - Merveilleux</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-500 mb-4">{success}</p>}

        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full p-2 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full p-2 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full p-2 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
          required
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="w-full p-2 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          className="w-full p-2 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
        />

        <button type="submit" className="w-full py-2 bg-[#2EC4B6] text-white font-semibold rounded hover:bg-[#1AA397] transition">
          Register
        </button>
      </form>
    </div>
  );
}
