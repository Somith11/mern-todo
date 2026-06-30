import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <span className="brand">
          <span className="dot" />
          Tabula
        </span>
        <div className="nav-user">
          <span className="who">
            Signed in as <strong>{user?.name}</strong>
          </span>
          <button className="linkbtn" onClick={logout}>
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}
