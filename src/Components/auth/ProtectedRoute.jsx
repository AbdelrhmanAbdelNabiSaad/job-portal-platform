import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, requireEmployer = false }) {
  const { isLoggedIn, isEmployer } = useContext(AuthContext);
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireEmployer && !isEmployer) {
    return <Navigate to="/" replace />;
  }

  return children;
}
