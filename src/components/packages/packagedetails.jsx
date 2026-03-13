import React, { useState, useEffect } from "react";
import { AppointmentDetailPopup } from "@components";
import { Pencil } from "lucide-react";

export const PackageDetails = ({ isOpen, onClose, pkg, onEdit }) => {
  const [prevPkg, setPrevPkg] = useState(null);

  useEffect(() => {
    if (pkg) setPrevPkg(pkg);
    if (!isOpen) setPrevPkg(null);
  }, [pkg, isOpen]);

  const handleEditClick = () => {
    if (onEdit && prevPkg) {
      onEdit(prevPkg);
    }
    onClose();
  };

  // Create grouped data structure
  const groupedData = {
    "Package Info": [
      { label: "Package Name", value: prevPkg?.service_package_name || "-" },
      { label: "Service", value: prevPkg?.service_type_name || "-" },
      { label: "Sub-Service", value: prevPkg?.service_subtype_name || "-" }
    ],
    "Session Info": [
      { label: "Timing", value: `${prevPkg?.session_time} Hours` || "-" },
      { label: "Frequency", value: prevPkg?.session_frequency || "-" },
      { label: "Visit Type", value: prevPkg?.visittype || "N/A" }
    ],
    "Pricing": [
      { label: "Base Price", value: `₹${Number(prevPkg?.rate || 0)}` },
      { 
        label: "Discount", 
        value: `${Number(prevPkg?.discount || 0)}%`,
        color: "text-red-500" 
      },
      {
        label: "Final Price",
        value: `₹${(
          Number(prevPkg?.rate || 0) *
          (1 - Number(prevPkg?.discount || 0) / 100)
        ).toFixed(2)}`,
        color: "text-primary"
      }
    ]
  };

  // Custom header with edit icon
  const customHeader = (
    <div className="flex items-center justify-center gap-2">
      <h3 className="text-lg font-heading font-semibold">Package Details</h3>
      <button
        onClick={handleEditClick}
        className="p-1 text-gray-500 hover:text-primary hover:bg-gray-100 rounded-full transition"
        title="Edit Package"
        aria-label="Edit package"
      >
        <Pencil className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <AppointmentDetailPopup
      title={customHeader}  // Pass the custom header instead of string
      groupedData={groupedData}
      isOpen={isOpen}
      onClose={onClose}
    />
  );
};
