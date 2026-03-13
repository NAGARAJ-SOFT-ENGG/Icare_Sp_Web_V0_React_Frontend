import React from "react";
import { AVATAR } from "@assets";
import { ListCard } from "@components";
import {toProperCase} from '@utils';

export const ServiceListSection = ({ appointments = [], selectedId, onView }) => {
  console.log("Test For Appointments in DC Services: ", appointments);
  
  return (
    <div className="h-[calc(100vh-160px)] overflow-y-auto pr-2 scroll-hide mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointments.map((appt) => {
          const {
            appointment_id,
            appointment_date,
            status = "Unknown",
            homecollection = false,
            subscriber = {},
            family_member = {},
            items = [],
            address = {},
          } = appt ?? {};

          // Title-casing helper
          const toTitleCase = (str) =>
            str?.toLowerCase().replace(/(?:^|[\s,])\w/g, (match) => match.toUpperCase());

          // Name fallback: family_member > subscriber > "Unnamed"
          const name =
            toTitleCase(family_member?.first_name && family_member?.last_name
              ? `${family_member.first_name} ${family_member.last_name}`
              : subscriber?.first_name && subscriber?.last_name
              ? `${subscriber.first_name} ${subscriber.last_name}`
              : "Unnamed");

          const mobile = subscriber?.mobile || "N/A";

          const itemLabels = [...new Set((items ?? []).map((item) => item?.test_types))];

          const totalRate = (items ?? []).reduce(
            (sum, item) => sum + (item?.final_price ?? item?.rate ?? 0),
            0
          );

          const displayDate = appointment_date
            ? new Date(appointment_date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : "N/A";

          const city = toTitleCase(address?.city ?? "N/A");

          return (
            <ListCard
              key={appointment_id}
              onClick={() => onView(appt)}
              className={`cursor-pointer transition-all ${
                selectedId === appointment_id
                  ? "border border-primary shadow-md bg-gray-50"
                  : "hover:shadow-sm hover:-translate-y-1 hover:bg-gray-100 border border-gray-200"
              }`}
              header={{
                avatar: AVATAR,
                title: name,
                subtitle: mobile,
              }}
              tag={toProperCase(status)}
              tagClass="bg-blue-100 text-primary"
              fields={[
                {
                  label: "Item Type",
                  value: toTitleCase(itemLabels.join(", ")) || "N/A",
                },
                {
                  label: "Total Rate",
                  value: `₹${totalRate.toFixed(2)}`,
                },
                {
                  label: "Date",
                  value: displayDate,
                },
                {
                  label: "Home Collection",
                  value: homecollection ? "Yes" : "No",
                },
                // {
                //   label: "City",
                //   value: city,
                // },
              ]}
            />
          );
        })}
      </div>
    </div>
  );
};
