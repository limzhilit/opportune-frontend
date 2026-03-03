import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/Auth";

export function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/sign-in" replace />;
  }
  return children;
} 