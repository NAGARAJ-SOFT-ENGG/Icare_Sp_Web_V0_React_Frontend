import React from "react";
import { PopUp } from "./popup";
import { AVATAR } from "@assets";

export const ProfilePopup = ({ isOpen, onClose, data }) => {
  const {
    businessName,
    firstName,
    // lastName,
    mobile,
    email,
    address,
    panNumber,
    aadharNumber,
    gstNumber,
    imageUrl
  } = data || {};

  console.log("ProfilePopup data", data);
  

  return (
    <PopUp isOpen={isOpen} onClose={onClose}>
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute text-2xl top-4 right-4 text-gray-600 hover:text-gray-900 focus:outline-none z-20"
      >
        ×
      </button>

      {/* Header with background */}
      <div className="relative bg-blue-100 h-24 -mt-6 -mx-6 rounded-t-xl overflow-visible">
        <div className="absolute top-0 left-0 w-full h-full bg-secondaryLight rounded-t-xl z-0" />

        {/* Avatar positioned between header & body */}
        <div className="absolute bottom-[-40px] left-6 z-10">
          <img
            src={imageUrl && imageUrl.trim() !== "" ? imageUrl : AVATAR}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />
        </div>

        {/* Business name */}
        <div className="absolute bottom-5 left-36 z-10 text-white">
          <h2 className="font-heading">{businessName}</h2>
        </div>
      </div>

      {/* Personal Details */}
      <div className="mt-12 px-2">
        <h3 className="font-heading">Personal Details</h3>
        <div className="space-y-2 text-sm text-gray-800">
          <div className="text-sm text-gray-800">
            <span className="font-secondary block">Business Name</span>
            <span className="font-primary">{businessName}</span>
          </div>
          {/* <div className="text-sm text-gray-800 mt-2">
            <span className="font-secondary block">Last Name</span>
            <span className="font-primary">{lastName}</span>
          </div> */}
          <div>
            <span className="font-secondary block">Mobile</span>
            <span className="font-primary">{mobile}</span>
          </div>
          <div>
            <span className="font-secondary block">Email</span>
            <span className="font-primary">{email}</span>
          </div>
          <div>
            <span className="font-secondary block">Address</span>
            <span className="font-primary">{address}</span>
          </div>
        </div>
      </div>

      {/* KYC Details */}
      <div className="mt-6 px-2">
        <h3 className="font-heading">KYC Details</h3>
        <div className="space-y-2 text-sm text-gray-800">
          <div>
            <span className="font-secondary block">PAN Number</span>
            <span className="font-primary">{panNumber}</span>
          </div>
          <div>
            <span className="font-secondary block">Aadhar Number</span>
            <span className="font-primary">{aadharNumber}</span>
          </div>
          <div>
            <span className="font-secondary block">GST Number</span>
            <span className="font-primary">{gstNumber}</span>
          </div>
        </div>
      </div>
    </PopUp>
  );
};


