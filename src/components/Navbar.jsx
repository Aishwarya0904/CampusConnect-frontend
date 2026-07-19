import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaGraduationCap,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();

  const { user, token, logout } = useAuth();

const isLoggedIn = !!token;
  const handleLogout = () => {
  logout();
  navigate("/");
};

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      style={{
        background: "#fff",
        boxShadow: "0 4px 20px rgba(0,0,0,.06)",
      }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold"
          to="/"
          style={{
            color: "var(--primary)",
            fontSize: "1.4rem",
          }}
        >
          <FaGraduationCap className="me-2" />
          CampusConnect
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbar"
        >
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>

            {isLoggedIn && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/dashboard">
                    Dashboard
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/profile">
                    Profile
                  </NavLink>
                </li>

                <li className="nav-item">
  <NavLink className="nav-link" to="/opportunities">
    Opportunities
  </NavLink>
</li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-primary"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="btn btn-primary"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <FaBell
                  size={20}
                  style={{
                    color: "var(--primary)",
                  }}
                />

                <span className="fw-semibold">
                  {user?.name}
                </span>

                <FaUserCircle
                  size={28}
                  style={{
                    color: "var(--primary)",
                  }}
                />

                <button
                  className="btn btn-danger btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;