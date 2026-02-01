import { Link, useNavigate } from "react-router-dom";
import { FaSignInAlt, FaUserPlus } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Merveilleux</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        {!user && (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}

        {user && (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>

            {user.role === "admin" && (
              <Link to="/admin" style={styles.admin}>Admin</Link>
            )}
{/* Login */}
<Link to="/login" className={linkClass}>
  <FaSignInAlt className="text-2xl" />
  <span className="text-sm mt-1">Login</span>
</Link>

{/* Register */}
<Link to="/register" className={linkClass}>
  <FaUserPlus className="text-2xl" />
  <span className="text-sm mt-1">Register</span>
</Link>

            <button onClick={logout} style={styles.btn}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#111",
    color: "#fff",
  },
  logo: {
    margin: 0,
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
  },
  admin: {
    color: "#00e5ff",
    fontWeight: "bold",
    textDecoration: "none",
  },
  btn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
  },
};

export default Navbar;
