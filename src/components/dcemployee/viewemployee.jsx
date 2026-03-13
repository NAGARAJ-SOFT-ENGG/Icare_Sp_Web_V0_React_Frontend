import React from "react";
import { EmployeeDetailsView } from "@components";
import {
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMap,
  HiOutlineBookOpen,
  HiOutlineBriefcase,
} from "react-icons/hi2";

export const DcEmployeeDetails = ({ isOpen, onClose, onEdit, employee }) => {
  if (!employee) return null;

  console.log("Employee Details in child:", employee);

  const formatRoleName = (role) =>
    role
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

  const rolesString = Array.isArray(employee.roles)
    ? employee.roles.map(formatRoleName).join(", ")
    : "";

  const fields = [
    // { label: "Name", value: employee.name, icon: HiOutlineUser },
    { label: "Address", value: employee.address, icon: HiOutlineMap },
    { label: "Email", value: employee.email, icon: HiOutlineEnvelope },
    // { label: "Mobile", value: employee.phone, icon: HiOutlinePhone },
    
    { label: "Qualification", value: employee.qualification, icon: HiOutlineBookOpen },
    { label: "Experience", value: employee.experience, icon: HiOutlineBriefcase },
    { label: "Service Type", value: employee.serviceType, icon: HiOutlineBriefcase },
    { label: "Roles", value: rolesString, icon: HiOutlineBriefcase },
  ];

  return (
    <EmployeeDetailsView
      isOpen={isOpen}
      onClose={onClose}
      onEdit={() => onEdit(employee)}
      headerData={{
        name: employee.name,              // ✅ Use consistent field
        image: employee.image,            // Optional
        phone: employee.phone,   // Or any other fallback
      }}
      fields={fields}
    />
  );
};
