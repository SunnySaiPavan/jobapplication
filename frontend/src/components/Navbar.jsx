import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
      <Link to="/">Jobs</Link>{" | "}

      {user?.role === "candidate" && (
        <>
          <Link to="/applications">My Applications</Link>{" | "}
          <Link to="/favourites">Saved Jobs</Link>{" | "}
        </>
      )}

      {user?.role === "admin" && (
        <Link to="/admin/jobs">Admin Jobs</Link>
      )}

      {!user ? (
        <>
          {" | "}
          <Link to="/login">Login</Link>{" | "}
          <Link to="/register">Register</Link>
        </>
      ) : (
        <button onClick={logout} style={{ marginLeft: 10 }}>
          Logout
        </button>
      )}
    </nav>
  );
}
