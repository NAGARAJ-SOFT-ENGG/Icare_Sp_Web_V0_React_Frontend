import React from "react";
import { AVATAR } from "@assets";
import { ListCard } from "@components";
import { format, parseISO } from "date-fns";

export const UpcomingOrdersList = ({ orders = [], selectedOrderId, onView }) => {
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
            session = {},
          } = service_package || {};

          const { start_date, start_time } = session;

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
              tag="Upcoming"
              tagClass="bg-green-100 text-green-800"
              fields={[
                {
                  label: "Date",
                  value: start_date ? format(parseISO(start_date), "dd, MMM yyyy") : "—",
                },
                {
                  label: "Time",
                  value: start_time && start_date ? format(parseISO(`${start_date}T${start_time}`), 'p') : "—",
                },
                { label: "Service", value: service_type_name },
                { label: "Type", value: service_subtype_name },
              ]}
            />
          );
        })}
      </div>
    </div>
  );
};
