import React from "react";
import { PopUp } from "./popup";
import { ButtonDark, ButtonLight } from "./button";

export const LogoutConfirmationModal = ({ isOpen, onConfirm, onCancel }) => {
  return (
    <PopUp isOpen={isOpen} onClose={onCancel} className="max-w-sm">
      <h2 className="font-primary-bold mb-4 text-center">
        Are you sure you want to log out?
      </h2>
      <div className="flex justify-between gap-4">
        <ButtonLight
          onClick={onCancel}
          className="flex-1 py-2"
        >
          Cancel
        </ButtonLight>
        <ButtonDark
          onClick={onConfirm}
          className="flex-1 py-2 "
        >
          Yes, Log Out
        </ButtonDark>
      </div>
    </PopUp>
  );
};