import React from "react";
import { AVATAR } from "@assets";
import { ListCard } from "@components";

export const InvoiceList = ({ invoiceData, selectedIndex, onSelect }) => {
  return (
    <div className="h-[calc(100vh-160px)] overflow-y-auto pr-2 scroll-hide mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {invoiceData.map((invoice, index) => (
          <ListCard
            key={index}
            onClick={() => onSelect(index)}
            className={`cursor-pointer transition-all ${
              selectedIndex === index
                ? "border border-primary shadow-md bg-gray-50"
                : "hover:shadow-sm hover:-translate-y-1 hover:bg-gray-100"
            }`}
            header={{
              avatar: invoice.patient?.image || AVATAR,
              title: invoice.patient?.name || "Unknown",
              subtitle: invoice.patient?.phone || "—",
            }}
            tag={invoice.service?.title}
            fields={[
              {
                label: "Invoice #",
                value: invoice.invoiceNum || "—",
              },
              {
                label: "Package",
                value: invoice.description?.package || "—",
              },
              {
                label: "Visit",
                value: invoice.service?.type || "—",
              },
            ]}
          />
        ))}
      </div>
    </div>
  );
};
