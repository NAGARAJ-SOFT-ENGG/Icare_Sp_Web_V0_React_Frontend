import React from "react";
import { ListCard } from "@components";
import { FaPhone } from "react-icons/fa6";

export const EmployeeCard = ({ employee, onClick, onEdit }) => {
  console.log("Legendary log of employee list: ", employee);
  
  return (
    <ListCard
      onClick={() => onClick(employee)}
      onEdit={onEdit ? () => onEdit(employee) : undefined}
      header={{
        avatar: employee.image || "",
        title: employee.name,
        subtitle: employee.email,
      }}
      tag={employee.tag}
      fields={[
        // { label: "ID", value: employee.id },
        { label: "Education", value: employee.education },
        {
          label: "Service Type",
          value: employee.serviceType.name,
          icon: () => (
            <span
              className={`w-2 h-2 rounded-full inline-block ${employee.serviceColorClass}`}
            />
          ),
        },
        { label: "Phone", value: employee.phone, icon: FaPhone },
      ]}
    />
  );
};
