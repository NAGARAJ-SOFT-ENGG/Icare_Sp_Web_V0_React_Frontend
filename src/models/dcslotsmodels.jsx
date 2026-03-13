


import { toIndianTimeWithAmPm } from "@utils";


/**
 * Maps a raw slot object from the API to a UI-friendly format.
 * @param {object} apiSlot
 * @returns {object}
 */

export const slotModel = (apiSlot) => {
  console.log("[Model] Raw API slot:", apiSlot);
  const rawStartTime = apiSlot.service_start_time.slice(0, 5); // "09:00"
  const rawEndTime = apiSlot.service_end_time.slice(0, 5); // "09:00"

const startTimeFormatted = toIndianTimeWithAmPm(rawStartTime); // "9:00 AM"
const endTimeFormatted = toIndianTimeWithAmPm(rawEndTime); // "9:00 AM"

  const model = {
    id: apiSlot.dc_slot_id,
    spId: apiSlot.dc_id,
    date: apiSlot.service_days.charAt(0).toUpperCase() + apiSlot.service_days.slice(1),
    startTime: startTimeFormatted,
    endTime:endTimeFormatted,
    maxBookings: apiSlot.booking_limit,
    bookedCount: apiSlot.booked_count,
    availableCount: (apiSlot.booking_limit ?? 0) - (apiSlot.booked_count ?? 0),
    isActive: true, // or add logic later
    raw: apiSlot,
  };

  console.log("[Model] Mapped slot model:", model);
  return model;
};


const getISOTime = (timeStr) => {
  if (!timeStr || typeof timeStr !== "string" || !timeStr.includes(":")) {
    console.warn("[Model] Invalid time string passed to getISOTime:", timeStr);
    return new Date().toISOString(); // fallback to current time
  }

  const [hours, minutes] = timeStr.split(":");
  const now = new Date();
  now.setHours(+hours, +minutes, 0, 0);
  return now.toISOString();
};

export const updateDCSlotModel = (formData) => {
  const toHHMMSS = (timeStr) => {
    if (!timeStr) return "00:00:00";
    const [hh, mm] = timeStr.split(":");
    return `${hh.padStart(2, "0")}:${mm.padStart(2, "0")}:00`;
  };

  return {
    slot_id: formData.slot_id,
    dc_id: formData.dc_id,
    service_start_time: toHHMMSS(formData.start_time), // e.g. "09:00:00"
    service_end_time: toHHMMSS(formData.end_time),     // e.g. "13:00:00"
    slot_duration: Number(formData.slot_duration),     // Required by backend
    booking_limit: Number(formData.max_bookings),
  };
};




const formatToHHMMSS = (timeStr) => {
  const [hh, mm] = timeStr.split(":");
  return `${hh.padStart(2, "0")}:${mm.padStart(2, "0")}:00`;
};

export const createSlotModel = (formData, { spId }) => {
  const selectedDays = Object.entries(formData.days)
    .filter(([_, isSelected]) => isSelected)
    .map(([day]) => day)
    .join(",");

  const durationInMinutes = (() => {
    const [sh, sm] = formData.start_time.split(":").map(Number);
    const [eh, em] = formData.end_time.split(":").map(Number);
    return (eh * 60 + em) - (sh * 60 + sm);
  })();

  return {
    dc_id: spId,
    service_days: selectedDays,
    service_start_time: formatToHHMMSS(formData.start_time),
    service_end_time: formatToHHMMSS(formData.end_time),
    slot_duration: durationInMinutes,
    booking_limit: Number(formData.max_bookings),
  };
};


