import { Navigate, useLocation } from "react-router-dom";
import type { PropsWithChildren } from "react";

export default function ProtectedRoute({ children }: PropsWithChildren) {
  const location = useLocation();
  const authed =
    typeof localStorage !== "undefined" &&
    localStorage.getItem("isAuthed") === "true";
  if (!authed) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}
