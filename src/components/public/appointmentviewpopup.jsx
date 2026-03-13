// import React, { useState, Fragment } from "react";
// import { Dialog, Transition, DialogPanel, TransitionChild } from "@headlessui/react";
// import { X } from "lucide-react";
// import { ButtonLight, ButtonDark, DeclinePopup, ReassignEmployeeList } from "@components";
// import {
//     HiOutlineUser,
//     HiOutlineCalendar,
//     HiOutlinePhone,
//     HiOutlineMap,
//     HiOutlineClock,
//     HiOutlineBeaker,
//     HiOutlineInformationCircle,
//     HiOutlineUserGroup,
//     HiOutlineClipboardDocumentList
// } from "react-icons/hi2";

// const iconMap = {
//     "subscriber name": <HiOutlineUser />,
//     "mobile": <HiOutlinePhone />,
//     "address": <HiOutlineMap />,
//     "date": <HiOutlineCalendar />,
//     "time": <HiOutlineClock />,
//     "reference id": <HiOutlineInformationCircle />,
//     "status": <HiOutlineInformationCircle />,
//     "service": <HiOutlineBeaker />,
//     "price": <HiOutlineClipboardDocumentList />,
//     "type": <HiOutlineUserGroup />,
// };




// export const AppointmentDetailPopup = ({
//     title = "Details",
//     data = {},
//     order = null,
//     isOpen = false,
//     onClose = () => {},
//     showReassign = false,
//     onDecline = () => {},
//     onAccept = () => {},
//     onAssign = () => {},
//     acceptText = "Accept",
//     showDeclineButton = true,
//     status,
//     groupedData = null, // if null, fallback to auto-generate
// }) => {

//     const [showEmployeePopup, setShowEmployeePopup] = useState(false);
//     const [showDeclinePopup, setShowDeclinePopup] = useState(false);

//     // Auto-generate fallback
//     const autoGrouped = {
//         "Details": Object.entries(data).map(([key, val]) => ({
//             label: key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
//             value: typeof val === "object" ? JSON.stringify(val) : val?.toString(),
//         })),
//     };

//     const getIcon = (label) => {
//         const key = label.toLowerCase();
//         return iconMap[key] || null;
//     };

//     const grouped = groupedData || autoGrouped;

//     return (
//         <>
//             <Transition appear show={isOpen} as={Fragment}>
//                 <Dialog as="div" className="relative z-50" onClose={onClose}>
//                     <TransitionChild as={Fragment} enter="ease-out duration-500" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-300" leaveFrom="opacity-100" leaveTo="opacity-0">
//                         <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
//                     </TransitionChild>

//                     <div className="fixed inset-0 z-50 overflow-y-auto">
//                         <div className="flex min-h-full items-start justify-center p-4 pt-20 text-center">
//                             <TransitionChild as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95 translate-y-4" enterTo="opacity-100 scale-100 translate-y-0" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100 translate-y-0" leaveTo="opacity-0 scale-95 translate-y-4">
//                                 <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-xl bg-white p-6 text-left align-middle shadow-xl relative">

//                                     <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition" aria-label="Close popup">
//                                         <X className="w-5 h-5" />
//                                     </button>

//                                     <h3 className="text-lg font-heading text-center font-semibold mb-4">{title}</h3>
//                                     {/* Top Info Bar: Date & Time */}


//                                     <div className="flex flex-col md:flex-row justify-center gap-6 text-sm text-primary">
//                                         {Object.entries(grouped).map(([sectionTitle, fields]) => (
//                                             <div key={sectionTitle} className="flex-1">
//                                                 <h4 className="font-heading mb-2">{sectionTitle}</h4>
//                                                 <div className="space-y-2">
//                                                     {fields.map(({ label, value }, idx) =>
//                                                         value ? (
//                                                             <div key={idx}>
//                                                                 <span className="font-secondary flex items-center gap-1 text-primary">
//                                                                     {getIcon(label)}
//                                                                     <span>{label.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</span>
//                                                                 </span>
//                                                                 <p className="font-primary font-bold text-lg break-words">{value}</p>
//                                                             </div>
//                                                         ) : null
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>

//                                     {showReassign && (
//                                         <div className="flex justify-center gap-4 mt-6">
//                                             {showDeclineButton && (
//                                                 <ButtonLight className="min-w-[150px] py-2" onClick={() => setShowDeclinePopup(true)}>
//                                                     Decline
//                                                 </ButtonLight>
//                                             )}
//                                             <ButtonDark className="min-w-[150px] py-2" onClick={() => {
//                                                 setShowEmployeePopup(true);
//                                                 onAccept();
//                                             }}>
//                                                 {acceptText}
//                                             </ButtonDark>
//                                         </div>
//                                     )}
//                                 </DialogPanel>
//                             </TransitionChild>
//                         </div>
//                     </div>
//                 </Dialog>
//             </Transition>

//             <DeclinePopup isOpen={showDeclinePopup} order={order} onClose={() => setShowDeclinePopup(false)} onSuccess={onDecline} />
//             <ReassignEmployeeList isOpen={showEmployeePopup} order={order} onAssign={onAssign} onClose={() => setShowEmployeePopup(false)} />
//             {status === "Scheduled" && (
//                 <div className="flex justify-center gap-4 mt-6">
//                     {showDeclineButton && (
//                         <ButtonLight
//                             className="min-w-[150px] py-2"
//                             onClick={() => setShowDeclinePopup(true)}
//                         >
//                             Decline
//                         </ButtonLight>
//                     )}
//                     <ButtonDark
//                         className="min-w-[150px] py-2"
//                         onClick={() => {
//                             setShowEmployeePopup(true);
//                             onAccept();
//                         }}
//                     >
//                         Assign
//                     </ButtonDark>
//                 </div>
//             )}

//             {status === "Assigned" && (
//                 <div className="flex justify-center gap-4 mt-6">
//                     <ButtonDark className="min-w-[150px] py-2" onClick={() => onAssign("Samples Collected")}>
//                         Mark Sample Collected
//                     </ButtonDark>
//                 </div>
//             )}

//             {status === "Samples Collected" && (
//                 <div className="flex justify-center gap-4 mt-6">
//                     <ButtonDark className="min-w-[150px] py-2" onClick={() => onAssign("Completed")}>
//                         Mark Completed
//                     </ButtonDark>
//                 </div>
//             )}

//         </>
//     );
// };

import React, { Fragment } from "react";
import {
  Dialog,
  Transition,
  DialogPanel,
  TransitionChild,
} from "@headlessui/react";
import { X, Pencil } from "lucide-react";
import {
  HiOutlineUser,
  HiOutlineCalendar,
  HiOutlinePhone,
  HiOutlineMap,
  HiOutlineClock,
  HiOutlineBeaker,
  HiOutlineInformationCircle,
  HiOutlineUserGroup,
  HiOutlineClipboardDocumentList,
} from "react-icons/hi2";

// Icon mapping for field labels
const iconMap = {
  "subscriber name": <HiOutlineUser />,
  mobile: <HiOutlinePhone />,
  address: <HiOutlineMap />,
  date: <HiOutlineCalendar />,
  time: <HiOutlineClock />,
  "reference id": <HiOutlineInformationCircle />,
  status: <HiOutlineInformationCircle />,
  service: <HiOutlineBeaker />,
  price: <HiOutlineClipboardDocumentList />,
  type: <HiOutlineUserGroup />,
};

export const AppointmentDetailPopup = ({
  title = "Details",
  data = {},
  groupedData = null,
  order = null,
  isOpen = false,
  onClose = () => {},
  customFooter = null,
  onEdit = null, // optional callback when pen icon is clicked
}) => {
  const autoGrouped = {
    Details: Object.entries(data).map(([key, val]) => ({
      label: key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      value: typeof val === "object" ? JSON.stringify(val) : val?.toString(),
    })),
  };

  const grouped = groupedData || autoGrouped;

  const getIcon = (label) => {
    const key = label.toLowerCase();
    return iconMap[key] || null;
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
        </TransitionChild>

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

                {/* Title and Edit Icon */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <h3 className="text-lg font-heading font-semibold text-center">
                    {title}
                  </h3>
                </div>

                {/* Grouped Data */}
                <div className="flex flex-col md:flex-row justify-center gap-6 text-sm text-primary">
                  {Object.entries(grouped).map(([sectionTitle, fields]) => (
                    <div key={sectionTitle} className="flex-1">
                      <h4 className="font-heading mb-2">{sectionTitle}</h4>
                      <div className="space-y-2">
                        {fields.map(({ label, value }, idx) =>
                          value ? (
                            <div key={idx}>
                              <span className="font-secondary flex items-center gap-1 text-primary">
                                {/* {getIcon(label)} */}
                                <span>
                                  {label
                                    .replace(/_/g, " ")
                                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                                </span>
                              </span>
                              <p className="font-primary font-bold text-lg break-words">
                                {value}
                              </p>
                            </div>
                          ) : null
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer if provided */}
                {customFooter && <div>{customFooter}</div>}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};



