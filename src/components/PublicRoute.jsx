import { Navigate } from "react-router-dom";
import { isAuthenticated, getLastRole } from "../utils/auth";

export const PublicRoute = ({ children }) => {
  if (isAuthenticated()) {
    const lastRole = getLastRole();
    return lastRole === "EMPLOYER"
      ? <Navigate to="/employer-dashboard" replace />
      : <Navigate to="/jobseeker-profile" replace />;
  }
  return children;
};