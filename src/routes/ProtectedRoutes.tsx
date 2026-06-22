import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context";
import { Loader } from "../components/common/Loader";

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export const PublicRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  return !isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
};
