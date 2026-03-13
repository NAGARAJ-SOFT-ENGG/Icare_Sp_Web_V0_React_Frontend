import React from "react";
import { AVATAR } from "@assets";
import { ListCard } from "@components";

export const OngoingOrdersList = ({ orders = [], selectedOrderId, onView }) => {
  console.log("Rendering OngoingOrdersList with orders:", orders);
  
  return (
    <div className="h-[calc(100vh-160px)] overflow-y-auto pr-2 scroll-hide mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const {
            sp_appointment_id,
            subscriber_name,
            sp_employee_name,
            service_package,
          } = order;

          const {
            service_type_name = "N/A",
            service_subtype_name = "N/A",
            visittype = "N/A",
            session = {},
          } = service_package || {};

          const { session_time = "N/A", session_frequency = "N/A" } = session;

          return (
            <ListCard
              key={sp_appointment_id}
              onClick={() => onView(order)}
              className={`cursor-pointer transition-all ${
                selectedOrderId === sp_appointment_id
                  ? "border border-primary shadow-md bg-gray-50"
                  : "hover:shadow-sm hover:-translate-y-1 hover:bg-gray-100 border border-gray-200"
              }`}
              header={{
                avatar: AVATAR,
                title: subscriber_name || "No Name",
                subtitle: `Assigned to: ${sp_employee_name || "N/A"}`,
              }}
              tag={service_type_name}
              tagClass="bg-blue-100 text-primary"
              fields={[
                {
                  label: "Sub-Service",
                  value: service_subtype_name,
                  icon: () => (
                    <span className="w-2 h-2 rounded-full inline-block bg-blue-600" />
                  ),
                },
                { label: "Package", value: `${session_time} | ${session_frequency}` },
                { label: "Visit Type", value: visittype },
              ]}
            />
          );
        })}
      </div>
    </div>
  );
};
