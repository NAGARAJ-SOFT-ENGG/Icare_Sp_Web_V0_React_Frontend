import React, { useState } from "react";
import { Drawer, Input } from "@components";
import { createDcSlot } from "@services";
import { createSlotModel } from "@models";

export const CreateSlotDrawer = ({ isOpen, onClose, spId, onSuccess }) => {
 const [formData, setFormData] = useState({
  start_time: "",
  end_time: "",
  max_bookings: 5,
  days: {
    monday: false,
    tuesday: false,
    wednesday: false,
    thursday: false,
    friday: false,
    saturday: false,
    sunday: false,
  },
});


  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.startsWith("day_")) {
      const dayKey = name.replace("day_", "");
      setFormData((prev) => ({
        ...prev,
        days: {
          ...prev.days,
          [dayKey]: checked,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    setErrors((prev) => ({ ...prev, [name]: null }));
  };

const validateForm = () => {
  const newErrors = {};
  if (!formData.start_time) newErrors.start_time = "Start time is required.";
  if (!formData.end_time) newErrors.end_time = "End time is required.";
  if (!formData.max_bookings || formData.max_bookings < 1)
    newErrors.max_bookings = "Must be at least 1 booking.";
  const hasDaySelected = Object.values(formData.days).some(Boolean);
  if (!hasDaySelected) newErrors.days = "At least one day must be selected.";
  return newErrors;
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsLoading(false);
      return;
    }

    try {
      const payload = createSlotModel(formData, { spId });
      await createDcSlot(payload);
      onClose();
      onSuccess?.();
    } catch (err) {
      setErrors({ general: "Failed to create slot." });
    } finally {
      setIsLoading(false);
    }
  };

const formFields = [
  { name: "start_time", label: "Start Time", type: "time", required: true },
  { name: "end_time", label: "End Time", type: "time", required: true },
  { name: "max_bookings", label: "Max Bookings", type: "number", required: true },
];


  const dayCheckboxes = [
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"
  ];

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Slot"
      formFields={formFields}
      formData={formData}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isLoading={isLoading}
      footer={
  <div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
      {dayCheckboxes.map((day) => (
        <label key={day} className="flex items-center gap-2 text-sm capitalize">
          <input
            type="checkbox"
            name={`day_${day}`}
            checked={formData.days[day]}
            onChange={handleChange}
          />
          {day}
        </label>
      ))}
    </div>
    {errors.days && <p className="text-red-500 text-xs mb-2">{errors.days}</p>}

    {/* ✅ Add the submit button here manually */}
    <div className="pt-4 flex justify-end">
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? "Submitting..." : "Submit"}
      </button>
    </div>
  </div>
}

    />
  );
};
