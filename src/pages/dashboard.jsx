import React, { useContext } from "react";
import { SignInContext } from "@context";
import { NursingTherapyDashboard } from "./nursingdashboard"; // Corrected component name (if you renamed it)
import { DcDashboard } from "./dcdashboard";
import { Layout, ICSpinner } from "@components";
import { useRBAC } from "@hooks";
import { Roles } from "@constants";

export const Dashboard = () => {
  const { signInData, isLoading: signInLoading } = useContext(SignInContext);
  const { hasAnyRole, hasRole } = useRBAC(); // Use the useRBAC hook here

  if (signInLoading) {
    return (
      <Layout>
        <ICSpinner />
      </Layout>
    );
  }

  // Determine which dashboard to render based on roles
  if (hasAnyRole([Roles.NURSING_CARE, Roles.THERAPY])) {
    return <NursingTherapyDashboard />;
  } else if (hasRole(Roles.DIAGNOSTIC_CENTRE)) {
    return <DcDashboard />;
  } else {
    // Fallback for unknown service categories or if no specific dashboard is matched
    return (
      <Layout>
        <div className="text-center py-10">
          <h2 className="text-xl font-semibold text-gray-700">
            Dashboard not available for your role.
          </h2>
          <p className="text-gray-500 mt-2">
            Please ensure your service provider account has a valid service category.
          </p>
        </div>
      </Layout>
    );
  }
};