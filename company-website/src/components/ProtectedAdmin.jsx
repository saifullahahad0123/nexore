import { Navigate } from "react-router-dom";

function ProtectedAdmin({ children }) {
  const isAdmin = localStorage.getItem("adminLoggedIn") === "true";

  if (!isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default ProtectedAdmin;