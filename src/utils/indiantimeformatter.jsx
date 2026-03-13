export const toIndianTimeWithAmPm = (timeStr) => {
  // timeStr format: "HH:mm"
  const [hours, minutes] = timeStr.split(':').map(Number);

  // Create a date object with today's date and given time in local timezone
  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes);
  date.setSeconds(0);
  date.setMilliseconds(0);

  // Convert the date to Indian time zone string in 12-hour format with AM/PM
  return date.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  });
};


export const to24HourFormat = (time12h) => {
  // e.g. "9:00 AM" or "12:30 PM"
  const [time, modifier] = time12h.split(" ");
  let [hours, minutes] = time.split(":");
  hours = parseInt(hours, 10);

  if (modifier.toUpperCase() === "PM" && hours !== 12) {
    hours += 12;
  } else if (modifier.toUpperCase() === "AM" && hours === 12) {
    hours = 0;
  }

  return `${hours.toString().padStart(2, "0")}:${minutes}`;
};

