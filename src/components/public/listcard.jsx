// components/ListCard.jsx
import React from "react";
import { AVATAR } from "@assets";
import { FaPhone } from "react-icons/fa6";

export const ListCard = ({ onClick, header, tag, fields = [] }) => {
  return (
    <div
      onClick={onClick}
      className="mt-3 bg-white rounded-xl shadow-sm p-4 transition-all duration-300 ease-in-out hover:shadow-md hover:-translate-y-1 cursor-pointer"
    >
      {/* Header Section */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <img
            src={header?.avatar || AVATAR}
            alt={header.title}
            className="w-12 h-12 rounded-full object-cover border"
          />
          <div>
            <h4 className="font-primary-bold">{header.title}</h4>
            <p className=" font-secondary">
              {header.subtitle}
            </p>
          </div>
        </div>

        {tag && (
          <span className="bg-[#EDF4FE] text-heading text-xs font-medium px-2 py-1 rounded">
            {tag}
          </span>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-outline mb-4" />

      {/* Dynamic Fields */}
      <div className="font-secondary space-y-1">
        {fields.map(({ label, value, icon: Icon }, idx) => (
          <div key={idx} className="flex justify-between items-center">
            <span>{label}</span>
            <span className="flex items-center gap-1 font-primary">
              {Icon && <Icon />}
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
