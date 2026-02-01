import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-[#2A2A3D] shadow-md py-4 px-6 flex justify-between items-center">
      {/* Logo / Site Title */}
      <h1 className="text-2xl md:text-3xl font-extrabold text-[#4D9DE0]">
        RwaConnect – Merveilleux
      </h1>

      {/* Navigation Links */}
      <ul className="flex gap-6 text-[#E0E0E0] font-semibold">
        <li>
          <Link
            to="/"
            className="hover:text-[#2EC4B6] transition-colors duration-200"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/opportunities"
            className="hover:text-[#2EC4B6] transition-colors duration-200"
          >
            Opportunities
          </Link>
        </li>
        <li>
          <Link
            to="/admin"
            className="hover:text-[#2EC4B6] transition-colors duration-200"
          >
            Admin
          </Link>
        </li>
        <li>
          <Link
            to="/login"
            className="hover:text-[#2EC4B6] transition-colors duration-200"
          >
            Login
          </Link>
        </li>
        <li>
          <Link
            to="/register"
            className="hover:text-[#2EC4B6] transition-colors duration-200"
          >
            Register
          </Link>
        </li>
      </ul>
    </nav>
  );
}
