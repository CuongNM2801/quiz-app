import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly }) {
  const { isAuthenticated, user, isLoading } = useSelector(
    (state) => state.auth
  );

  // 🟡 CHẶN render khi chưa load xong
  if (isLoading) return <div>Loading...</div>;

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (adminOnly && !user?.admin) {
    return <Navigate to="/" />;
  }

  return children;
}