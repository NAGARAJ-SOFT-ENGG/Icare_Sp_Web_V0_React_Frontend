import React from "react";
import { ListCard } from "@components";
import { FaPhone } from "react-icons/fa6";

/**
 * @param {object} props
 * @param {object} props.employee - The formatted employee object.
 * @param {Function} props.onClick - Callback when card is clicked.
 * @param {Function} [props.onEdit] - Optional edit callback.
 */
export const DCEmployeeCard = ({ employee, onClick, onEdit }) => {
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
        { label: "Qualification", value: employee.qualification },
        {
          label: "Service Type",
          value: employee.serviceLabel || employee.serviceType,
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
