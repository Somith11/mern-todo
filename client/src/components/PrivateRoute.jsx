import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Wraps protected pages. While we're checking the token, show nothing;
// once we know, either render the page or redirect to login.
export default function PrivateRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="spinner" aria-label="Loading" />;
  }
  return user ? children : <Navigate to="/login" replace />;
}
