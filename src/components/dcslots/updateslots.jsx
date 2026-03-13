import React, { useState, useEffect } from "react";
import { Drawer } from "@components";
import { updateDCSlotModel } from "@models";
import { updateDcSlot } from "@services";
import { to24HourFormat } from "@utils";

/**
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {Function} props.onClose
 * @param {Function} props.onSuccess
 * @param {object} props.slot - Selected slot object
 */
export const UpdateDCSlotDrawer = ({ isOpen, onClose, onSuccess, slot }) => {
const [formData, setFormData] = useState({
  start_time: "",
  end_time: "",
  max_bookings: "",
  slot_duration: "",
});

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  console.log("Slot Values in Update Slot Drawer", slot);
  

useEffect(() => {
  if (slot?.raw) {
    setFormData({
      start_time: slot.raw.service_start_time?.slice(0, 5) || "",
      end_time: slot.raw.service_end_time?.slice(0, 5) || "",
      max_bookings: slot.raw.booking_limit?.toString() || "",
      slot_duration: slot.raw.slot_duration?.toString() || "30",
    });
  }
}, [slot]);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

const validate = () => {
  const errs = {};
  if (!formData.start_time) errs.start_time = "Start time is required";
  if (!formData.end_time) errs.end_time = "End time is required";
  if (!formData.max_bookings) errs.max_bookings = "Max bookings required";
  if (!formData.slot_duration) errs.slot_duration = "Slot duration is required";
  return errs;
};


const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setIsSubmitting(true);
  try {
    const payload = updateDCSlotModel({
      ...formData,
      slot_id: slot.raw?.dc_slot_id || slot.id,
      dc_id: slot.raw?.dc_id || slot.spId,
    });

    console.log("[Submit] Payload to send:", payload);

    await updateDcSlot(payload);
    onSuccess?.();
    onClose();
  } catch (err) {
    console.error("Slot update error:", err);
  } finally {
    setIsSubmitting(false);
  }
};


const formFields = [
  { name: "start_time", label: "Start Time", type: "time", required: true },
  { name: "end_time", label: "End Time", type: "time", required: true },
  { name: "slot_duration", label: "Slot Duration (mins)", type: "number", required: true },
  { name: "max_bookings", label: "Max Bookings", type: "number", required: true },
];


  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Update Slot"
      formFields={formFields}
      formData={formData}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isLoading={isSubmitting}
    />
  );
};
