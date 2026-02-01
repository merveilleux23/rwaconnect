import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ darkMode, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/login", { email, password });
      // Save user to localStorage
      localStorage.setItem("user", JSON.stringify(res.data));
      // Update App state
      setUser(res.data);
      // Redirect based on role
      if (res.data.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className={darkMode ? "bg-[#1E1E2F] text-white min-h-screen flex items-center justify-center" : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen flex items-center justify-center"}>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#2A2A3D] p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#2EC4B6]">Login</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
        />

        <button
          type="submit"
          className="w-full py-3 bg-[#2EC4B6] text-white font-bold rounded hover:bg-[#1AA397] transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
