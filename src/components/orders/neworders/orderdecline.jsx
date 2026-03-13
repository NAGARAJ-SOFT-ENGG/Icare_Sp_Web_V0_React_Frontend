import React, { useState } from "react";
import { PopUp, ButtonDark, ButtonLight, Input } from "@components";
import { updateServiceAcceptance } from "@services";
import { updateServiceAcceptanceModel } from "@models";

export const DeclinePopup = ({ isOpen, onClose, order, onSuccess }) => {
  const [remarks, setRemarks] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  console.log("Check for Orders in decline: ", order);
  
  const handleSubmit = async () => {
    if (!order) return;


    setIsSubmitting(true);
    try {
      await updateServiceAcceptance(order, "Declined", {
        remarks: remarks,
      });
      setRemarks(""); // Reset on success
      onSuccess?.(order.sp_appointment_id);
      onClose();
    } catch (error) {
      // Error is already toasted by the centralized apiCall helper
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PopUp isOpen={isOpen} onClose={onClose}>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-heading mb-2">Decline Order</h2>
        <Input
          placeholder="Remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <ButtonLight onClick={onClose} className="px-4 py-2">Cancel</ButtonLight>
        <ButtonDark
          onClick={handleSubmit}
          className="px-4 py-2"
          disabled={isSubmitting}
        >{isSubmitting ? "Submitting..." : "Submit"}</ButtonDark>
      </div>
    </PopUp>
  );
};
