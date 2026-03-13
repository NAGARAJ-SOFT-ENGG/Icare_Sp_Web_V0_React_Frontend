import React from "react";
import { ListCard } from "@components";

const serviceTypeColors = {
  "Mother & Baby Care": "bg-purple-500",
};

export const PackageList = ({
  packages = [],
  onSelectPackage,
  selectedPackageIndex,
}) => {
  return (
    <div className="h-[calc(100vh-160px)] overflow-y-auto pr-2 scroll-hide mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg, index) => {
          const {
            service_package_id,
            service_package_name,
            service_type_name,
            service_subtype_name,
            session_time,
            session_frequency,
            rate,
            discount,
            visittype,
          } = pkg;

          const colorClass = serviceTypeColors[service_type_name] || "bg-gray-400";
          const finalName = service_package_name?.trim() || `${service_type_name}`;
          const discountedPrice = rate - (rate * discount) / 100;

          return (
            <ListCard
              key={service_package_id || index}
              onClick={() => onSelectPackage(pkg, index)}
              className={`cursor-pointer transition-all ${
                selectedPackageIndex === index
                  ? "border border-primary shadow-md bg-gray-50"
                  : "hover:shadow-sm hover:-translate-y-1 hover:bg-gray-100"
              }`}
              header={{
                title: finalName,
                subtitle: service_subtype_name,
                avatar: null,
              }}
              tag={visittype}
              fields={[
                {
                  label: "Service Type",
                  value: service_type_name,
                  icon: () => (
                    <span className={`w-2 h-2 rounded-full inline-block ${colorClass}`} />
                  ),
                },
                {
                  label: "Session",
                  value: `${session_frequency}`,
                },
                {
                  label: "Price",
                  value: `₹${discountedPrice}`,
                },
              ]}
            />
          );
        })}
      </div>
    </div>
  );
};
