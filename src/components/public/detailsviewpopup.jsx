import React, { Fragment, useState } from "react";
import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import {
  HiOutlineUser,
  HiOutlineCalendar,
  HiOutlinePhone,
  HiOutlineMap,
  HiOutlineClock,
} from "react-icons/hi2";
import { X } from "lucide-react";
import { ButtonDark, ButtonLight, ReassignEmployeeList, DeclinePopup } from "@components";

// Map label keys to icons (lowercase keys)
const iconMap = {
  name: <HiOutlineUser />,
  mobile: <HiOutlinePhone />,
  address: <HiOutlineMap />,
  date: <HiOutlineCalendar />,
  time: <HiOutlineClock />,
};

export const DetailPopup = ({
  title = "Details",
  data = {},
  order = null,
  isOpen = false,
  onClose = () => { },
  showReassign = false,
  onDecline = () => { },
  onAccept = () => { },
  onAssign = () => { },
  acceptText = "Accept",
  showDeclineButton = true,
}) => {
  const [showEmployeePopup, setShowEmployeePopup] = useState(false);
  const [showDeclinePopup, setShowDeclinePopup] = useState(false);

  // Group the data for display
  const grouped = {
    // Subscriber: {
    //   "Name": data["Subscriber Name"],
    //   "Mobile": data["Mobile"],
    //   "Address": data["Address"],
    //   "Assigned To": data["Assigned To"],
    //   "Employee Mobile": data["Employee Mobile"],
    // },
    Service: {
      "Service": data["Service"],
      "Sub Type": data["Sub-Type"],
      "Visit Type": data["Type"],
      // "Mode": data["Mode"],


    },
    Session: {
      "Start Date": data["Start Date"],
      "End Date": data["End Date"],
      "Timing": data["Timing"],
    },
    Package: {
      "Package": data["Package"],
      "Price": data["Price"],
      "Total": data["Total"],
    },
  };

  console.log("Popup Data for testing and re allingnong the subs mobile number:", data);


  // Accept button handler
  const handleAcceptClick = () => {
    setShowEmployeePopup(true);
    onAccept();
  };

  return (
    <>
      <Transition show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={onClose}>
          {/* Background overlay - moved inside Dialog */}
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
          </TransitionChild>

          {/* Container for the panel */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-start justify-center p-4 pt-20 text-center">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95 translate-y-4"
                enterTo="opacity-100 scale-100 translate-y-0"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100 translate-y-0"
                leaveTo="opacity-0 scale-95 translate-y-4"
              >
                <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-xl bg-white p-6 text-left align-middle shadow-xl relative">
                  {/* Close Button */}
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
                    aria-label="Close popup"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Title */}
                  {/* New Order Details section (Subscriber info) */}
                  <div className="mb-6 flex flex-col items-center text-sm text-primary">

                    {/* Name */}
                    {data["Subscriber Name"] && (
                      <div className="text-center name-block">
                        <p className="font-heading">{data["Subscriber Name"]}</p>
                      </div>
                    )}

                    {/* Mobile */}
                    {data["Subscriber Mobile"] && (
                      <div className="text-center mobile-block">
                        <p className="font-secondary">{data["Subscriber Mobile"]}</p>
                      </div>
                    )}

                    {/* Address */}
                    {data["Address"] && (
                      <div className="text-center address-block">
                        <p className="font-secondary">{data["Address"]}</p>
                      </div>
                    )}

                  </div>
                  {/* Date and Time display */}
                  {(data["Date"] || data["Time"]) && (
                    <div className="mb-6 text-sm text-primary font-secondary flex justify-between">
                      {data["Date"] && (
                        <div className="flex items-center gap-1">
                          <HiOutlineCalendar />
                          <span>{data["Date"]}</span>
                        </div>
                      )}
                      {data["Time"] && (
                        <div className="flex items-center gap-1">
                          <HiOutlineClock />
                          <span>{data["Time"]}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Data grouped by sections */}
                  {/* Grouped Sections including Monitoring */}
                  <div className="flex flex-col md:flex-row justify-center gap-6 text-sm text-primary">
                    {Object.entries(grouped).map(([sectionTitle, fields]) => (
                      <div key={sectionTitle} className="flex-1">
                        <h4 className="font-heading mb-2">{sectionTitle}</h4>
                        <div className="space-y-2">
                          {Object.entries(fields).map(([label, value]) =>
                            value ? (
                              <div key={label}>
                                <span className="font-secondary flex items-center gap-1 text-primary">
                                  {iconMap[label.toLowerCase()] || null}
                                  {label}
                                </span>
                                <p className="font-primary font-bold text-lg">{value}</p>
                              </div>
                            ) : null
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Monitoring as its own column */}
                    {data.monitoring && (
                      <div className="flex-1">
                        <h4 className="font-heading mb-2">Monitoring</h4>
                        <div className="space-y-4">
                          {[
                            ["Vitals", data.monitoring.vitals],
                            ["Medication", data.monitoring.medication],
                            ["Food", data.monitoring.food],
                          ].map(([label, value]) => (
                            <div key={label} className="flex flex-col items-start">
                              <span className="font-secondary text-primary font-medium">{label}</span>
                              <div className="flex items-center gap-2 mt-1">
                                {/* <input
                                      type="checkbox"
                                      checked={value}
                                      readOnly
                                      className="form-checkbox h-5 w-5 text-green-600 border-gray-300 rounded"
                                    /> */}
                                <div className="flex items-center gap-2">
                                  <div
                                    className={`h-5 w-5 flex items-center justify-center border rounded border-transparent ${value ? "bg-white" : "bg-white"
                                      }`}
                                  >
                                    {value && (
                                      <svg
                                        className="w-4 h-4 text-primary " // Use your primary violetish-blue here
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        viewBox="0 0 24 24"
                                      >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 6L9 17l-5-5" />
                                      </svg>
                                    )}
                                  </div>
                                  {/* <label className="font-secondary text-sm">{label}</label> */}
                                </div>
                                {/* <span className="text-sm text-gray-600">{value ? "Yes" : "No"}</span> */}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Accept and Decline buttons shown only if showReassign is true */}
                  {showReassign && (
                    <div className="flex justify-center gap-4 mt-6">
                      {showDeclineButton && (
                        <ButtonLight
                          className="min-w-[150px] py-2"
                          onClick={() => setShowDeclinePopup(true)}
                        >
                          Decline
                        </ButtonLight>
                      )}

                      <ButtonDark
                        className="min-w-[150px] py-2"
                        onClick={handleAcceptClick}
                      >
                        {acceptText}
                      </ButtonDark>
                    </div>
                  )}
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>

      {/* Decline remarks popup */}
      <DeclinePopup
        isOpen={showDeclinePopup}
        order={order}
        onClose={() => setShowDeclinePopup(false)}
        onSuccess={onDecline}
      />

      {/* Employee reassignment popup */}
      <ReassignEmployeeList
        isOpen={showEmployeePopup}
        order={order}
        onAssign={onAssign}
        onClose={() => setShowEmployeePopup(false)}
      />
    </>
  );
};
