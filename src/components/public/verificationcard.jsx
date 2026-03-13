import React from "react";
import { useNavigate } from "react-router-dom";
import { ButtonDark } from "./button";
import { PopUp } from "./popup";

export const VerificationCard = ({ isOpen, onClose, phoneNumber = "9900990009" }) => {
  const navigate = useNavigate();

  const handleProceed = () => {
    onClose(); // Optional: close the popup before navigation
    navigate("/");
  };

  return (
    <PopUp  isOpen={isOpen} onClose={onClose} className="max-w-sm">
      <div className="text-center">
        {/* Cloud Icon */}
        <div className="mb-4">
          <div className="w-24 h-24 mx-auto rounded-full bg-[#E5F3FF] flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-12 h-12 text-blue-300">
              <path
                fill="currentColor"
                d="M48.1 27.4A13.5 13.5 0 0 0 22 25.7a9.9 9.9 0 0 0-7.3 11.3c.4 2.1 1.5 4.1 3.1 5.4a1 1 0 0 0 .6.2h29a9.9 9.9 0 0 0 .7-15.2z"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-[#4F46E5] mb-2">Congratulations!</h2>

        {/* Message */}
        <p className="text-sm text-gray-600 mb-6 px-2">
          We will send a message soon to{" "}
          <span className="font-semibold text-black">{phoneNumber}</span> with a
          link to activate your account
        </p>

        {/* Button */}
        <ButtonDark onClick={handleProceed} className="w-full py-2">
          Check Your Mobile
        </ButtonDark>
      </div>
    </PopUp>
  );
};
