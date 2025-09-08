import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {
  // Get the token from the context to check for login status
  const { token } = useContext(AppContext);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

export default ProtectedRoute;
