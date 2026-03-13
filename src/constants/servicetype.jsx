export const SERVICE_TYPE_MAP = {
  "Nursing Care": {
    label: "Nursing Care"|| "Lab",
    colorClass: "bg-blue-600",
  },
  "Therapist": {
    label: "Therapy " || "Imaging",
    colorClass: "bg-yellow-400",
  },
  // You can extend this with more as needed
};

export const getServiceTypeInfo = (rawType = "") => {
  const match = Object.entries(SERVICE_TYPE_MAP).find(([key]) =>
    rawType.toLowerCase().includes(key.toLowerCase())
  );
  return match ? match[1] : { label: rawType, colorClass: "bg-gray-400" };
};
