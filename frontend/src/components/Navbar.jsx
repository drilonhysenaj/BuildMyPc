import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">BuildMyPC</Link>

      <nav className="navbar-links">
        <NavLink to="/" end>Produktet</NavLink>
        <NavLink to="/builder">Ndërto PC</NavLink>
        {user && <NavLink to="/orders">Porositë e mia</NavLink>}
        {isAdmin && <NavLink to="/admin" end>Admin</NavLink>}
        {isAdmin && <NavLink to="/admin/orders">Të gjitha porositë</NavLink>}

        {user ? (
          <>
            <span className="navbar-user">
              Përshëndetje, {user.fullName}
              {isAdmin && <span className="navbar-badge">Admin</span>}
            </span>
            <button className="navbar-button" onClick={handleLogout}>Dil</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Kyçu</NavLink>
            <NavLink to="/register" className="navbar-button">Regjistrohu</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}