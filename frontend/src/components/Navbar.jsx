import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CategoryIcon from "./CategoryIcon";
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
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-mark">
            <CategoryIcon category={0} size={22} />
          </span>
          BuildMyPC
        </Link>

        <nav className="navbar-links" aria-label="Navigimi kryesor">
          <NavLink to="/" end>Produktet</NavLink>
          <NavLink to="/builder">Ndërto PC</NavLink>
          {user && <NavLink to="/orders">Porositë e mia</NavLink>}
          {isAdmin && <NavLink to="/admin" end>Menaxho produktet</NavLink>}
          {isAdmin && <NavLink to="/admin/orders">Të gjitha porositë</NavLink>}
        </nav>

        <div className="navbar-account">
          {user ? (
            <>
              <span className="navbar-user">
                {user.fullName}
                {isAdmin && <span className="navbar-role">Admin</span>}
              </span>
              <button className="btn btn-quiet navbar-btn" onClick={handleLogout}>
                Dil
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="navbar-plain">Kyçu</NavLink>
              <Link to="/register" className="btn btn-primary navbar-btn">
                Krijo llogari
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}