// import { Navigate } from "react-router-dom";
// import { useRBAC } from "@hooks/useRBAC";

// export const ProtectedRoute = ({ element, allowedRoles }) => {
//   const { hasRole } = useRBAC();

//   return hasRole(allowedRoles) ? element : <Navigate to="/" />;
// };

// src/components/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import { useRBAC } from "@hooks";

export const ProtectedRoute = ({ element, allowedRoles }) => {
  const { hasAnyRole } = useRBAC();

  if (!allowedRoles || hasAnyRole(allowedRoles)) {
    return element;
  }

  return <Navigate to="/" />;
};

