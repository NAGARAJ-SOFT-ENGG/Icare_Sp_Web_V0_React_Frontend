// components/ConfirmActionPopup.jsx
import React from "react";
import { PopUp, ButtonDark, ButtonLight } from "@components";

/**
 * A dynamic, reusable confirmation popup.
 *
 * @param {boolean} isOpen - Modal visibility
 * @param {function} onClose - Cancel or close
 * @param {function} onConfirm - Confirm action callback
 * @param {string} title - Modal title
 * @param {string} message - Main confirmation message
 * @param {string} note - Additional warning or note
 * @param {string} actionLabel - Label for confirm button (e.g. "Delete", "Suspend")
 * @param {string} variant - Button variant ("danger" | "success" | "warning")
 */
export const ConfirmActionPopup = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  note = "",
  actionLabel = "Confirm",
  variant = "danger",
}) => {
  return (
    <PopUp isOpen={isOpen} onClose={onClose}>
      <div className="text-icon text-lg font-semibold mb-4">{title}</div>

      <div className="text-secondary text-sm space-y-2">
        <p>{message}</p>
        {note && <p className="text-md text-icon">{note}</p>}
      </div>

      <div className="mt-6 flex justify-end space-x-3">
        <ButtonLight className='px-2 py-2' variant="outline" onClick={onClose}>
          Cancel
        </ButtonLight>
        <ButtonDark  className='px-2 py-2' variant={variant} onClick={onConfirm}>
          {actionLabel}
        </ButtonDark>
      </div>
    </PopUp>
  );
};
