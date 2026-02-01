import React, { useState } from "react";
import axios from "axios";

export default function Profile({ user }) {
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState("");

  const save = async () => {
    await axios.put("http://localhost:5000/api/profile", {
      email: user.email,
      bio,
      skills
    });
    alert("Profile updated");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl text-[#2EC4B6] mb-4">My Profile</h2>

      <textarea
        placeholder="Bio"
        onChange={(e) => setBio(e.target.value)}
        className="w-full p-3 text-black"
      />

      <input
        placeholder="Skills (comma separated)"
        onChange={(e) => setSkills(e.target.value)}
        className="w-full p-3 text-black mt-4"
      />

      <button
        onClick={save}
        className="mt-4 px-6 py-2 bg-[#2EC4B6] text-white rounded"
      >
        Save
      </button>
    </div>
  );
}
