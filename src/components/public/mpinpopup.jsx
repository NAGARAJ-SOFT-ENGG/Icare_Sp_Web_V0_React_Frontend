import React, { useState } from "react";
import { Input, ButtonDark, PopUp } from "@components";
import { setMPIN } from "@services";
import { toast } from "react-toastify";


export const MPINPopup = ({ isOpen, onClose, onSubmit, mobile, disableOutsideClick = false }) => {
  const [mpin, setMpin] = useState("");
  const [error, setError] = useState(false);

  const handleConfirm = async () => {
    if (!/^\d{4}$/.test(mpin)) {
      setError(true);
      toast.error("MPIN must be a 6-digit number.");
      return;
    }
    setError(false);
    try {
      const formData = { mobile, mpin };
      await setMPIN(formData);
      toast.success("MPIN set successfully!");
      onSubmit(mpin);
      onClose(); // only close after success
    } catch (error) {
      console.error("Failed to set MPIN:", error);
      toast.error("Failed to set MPIN. Please try again.");
    }
  };

  return (
    <PopUp
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-sm"
      disableOutsideClick={disableOutsideClick}
    >
      <h2 className="text-lg font-semibold mb-4 text-center">Set Your MPIN</h2>
      <Input
        label="MPIN"
        type="password"
        placeholder="Enter 4-digit MPIN"
        value={mpin}
        onChange={e => setMpin(e.target.value)}
        error={error}
        required
      />
      <div className="mt-6 flex justify-end gap-2">
        {/* <ButtonDark onClick={onClose} className="px-4 py-2 bg-gray-300 text-black border-none hover:bg-gray-400">
          Cancel
        </ButtonDark> */}
        <ButtonDark onClick={handleConfirm} className="px-4 py-2">
          Confirm
        </ButtonDark>
      </div>
    </PopUp>
  );
};

