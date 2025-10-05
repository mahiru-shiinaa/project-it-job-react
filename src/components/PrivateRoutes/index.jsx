import { Navigate, Outlet } from "react-router-dom";

import { useSelector } from "react-redux";
function PrivateRoutes({ allowedRoles = [], redirectPath = "/auth/login" }) {
  const { isAuthenticated, userType } = useSelector((state) => state.auth);
  // Chưa đăng nhập
  if (!isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  // Không đúng role
  if (allowedRoles.length > 0 && !allowedRoles.includes(userType)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Pass → cho phép vào các route con
  return <Outlet />;
}

export default PrivateRoutes;
