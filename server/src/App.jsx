import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Opportunities from "./pages/Opportunities.jsx";
import Admin from "./pages/Admin.jsx";

function App() {
  return (
    <Router>
      <nav className="bg-blue-600 p-4 text-white flex space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/opportunities" className="hover:underline">Opportunities</Link>
        <Link to="/admin" className="hover:underline">Admin</Link>
      </nav>
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
