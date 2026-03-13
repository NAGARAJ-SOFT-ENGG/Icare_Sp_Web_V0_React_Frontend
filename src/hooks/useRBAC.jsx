// import { useContext } from "react";
// import { SignInContext } from "@context";

// // Normalize role strings like "Nursing Care" → "nursing_care"
// const normalize = (roleName) =>
//   roleName?.toLowerCase().replace(/\s+/g, "_").trim();

// export const useRBAC = () => {
//   const { signInData } = useContext(SignInContext);

//   const roles = (signInData?.serviceCategories || []).map((r) =>
//     normalize(r.name)
//   );

//   const hasRole = (required) => {
//     if (!roles.length) return false;
//     if (typeof required === "string") return roles.includes(normalize(required));
//     return required.some((role) => roles.includes(normalize(role)));
//   };

//   return { roles, hasRole };
// };

// src/hooks/useRBAC.js

import { useContext, useMemo } from "react";
import { SignInContext } from "@context";
import { Roles } from "@constants";

// Convert roles like "Nursing Care" → "nursing_care"
const normalizeRole = (roleName) =>
  roleName?.toLowerCase().replace(/\s+/g, "_").trim();

export const useRBAC = () => {
  const { signInData } = useContext(SignInContext);

  const roles = useMemo(() => {
    return (signInData?.serviceCategories || []).map((r) =>
      normalizeRole(r.name)
    );
  }, [signInData]);

  const hasRole = (role) => roles.includes(role);
  const hasAnyRole = (roleList) =>
    Array.isArray(roleList) && roleList.some((r) => roles.includes(r));

  return {
    roles,
    hasRole,
    hasAnyRole,
    allRoles: Roles, // for access if needed
  };
};


// App.jsx or DashboardRedirect.jsx
// import { useRBAC } from "@hooks/useRBAC";
// import { Navigate } from "react-router-dom";
// import { Roles } from "@constants/roles";

// const RoleBasedRedirect = () => {
//   const { roles } = useRBAC();

//   if (roles.includes(Roles.NURSING_CARE)) return <Navigate to="/nursing" />;
//   if (roles.includes(Roles.THERAPY)) return <Navigate to="/therapy" />;
//   if (roles.includes(Roles.DIAGNOSTIC_CENTRE)) return <Navigate to="/diagnostic" />;

//   return <Navigate to="/unauthorized" />;
// };

