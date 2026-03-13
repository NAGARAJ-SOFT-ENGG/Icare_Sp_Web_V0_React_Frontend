// @components/DCSlotCard.jsx

import React from "react";
import { ListCard } from "@components";
import { Clock, CalendarDays } from "lucide-react";

/**
 * @param {object} props
 * @param {object} props.slot - Formatted slot object
 * @param {Function} props.onClick
 */
export const DCSlotCard = ({ slot, onClick }) => {
  return (
    <ListCard
      onClick={() => onClick(slot)}
      header={{
        title: slot.date,
        subtitle: `${slot.startTime} - ${slot.endTime}`,
      }}
      tag={slot.isActive ? "Active" : "Inactive"}
      fields={[
        {
          label: "Bookings",
          value: `${slot.bookedCount}/${slot.maxBookings}`,
          icon: () => <Clock className="w-4 h-4" />,
        },
        {
          label: "Available",
          value: slot.availableCount,
          icon: () => <CalendarDays className="w-4 h-4" />,
        },
      ]}
    />
  );
};
