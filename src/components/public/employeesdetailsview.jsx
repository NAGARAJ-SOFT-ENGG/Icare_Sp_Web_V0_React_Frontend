import React, { Fragment } from "react";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { X, Pencil } from "lucide-react";
import { AVATAR } from "@assets";

const InfoItem = ({ icon: Icon, label, value }) => {
  let displayValue = value;

  // Format object values safely
  if (typeof value === "object" && value !== null) {
    displayValue = value.name || value.label || JSON.stringify(value);
  }

  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 text-primary">
        {Icon ? <Icon className="w-5 h-5" /> : null}
      </div>
      <div>
        <span className="font-secondary">{label}</span>
        <p className="font-primary">{displayValue}</p>
      </div>
    </div>
  );
};

export const EmployeeDetailsView = ({
  isOpen,
  onClose,
  onEdit,
  headerData = {},
  fields = [],
  isLoading,
  error,
}) => {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop Transition */}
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

        {/* Dialog Content Transition */}
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-4xl transform rounded-md bg-white text-left align-middle shadow-xl transition-all relative">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                {isLoading && (
                  <div className="flex justify-center items-center h-96">
                    <p className="text-lg text-gray-500">Loading details...</p>
                  </div>
                )}

                {error && !isLoading && (
                  <div className="flex flex-col justify-center items-center h-96 text-center p-4">
                    <p className="text-lg text-red-500 font-semibold">An Error Occurred</p>
                    <p className="text-gray-600 mt-2">{error}</p>
                  </div>
                )}

                {!isLoading && !error && (
                  <>
                    <div className="flex flex-col items-center bg-secondaryLight py-4 rounded-md text-center">
                      <img
                        src={headerData.image || AVATAR}
                        alt={headerData.name || "Employee"}
                        className="w-16 h-16 rounded-full object-cover ring-4 ring-primary-light hover:scale-105 transition-transform duration-300 mb-3"
                      />

                      {headerData.name && (
                        <div className="flex items-center justify-center gap-2">
                          <h3 className="font-heading text-xl font-semibold text-gray-900">
                            {headerData.name}
                          </h3>
                          <button
                            onClick={() => {
                              onEdit(headerData);
                              onClose();
                            }}
                            aria-label="Edit Employee"
                            className="text-primary hover:text-primary-dark transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {headerData.phone && (
                        <p className="text-sm text-gray-700 font-primary mt-1">{headerData.phone}</p>
                      )}

                      {headerData.role && (
                        <span className="text-sm text-gray-500 font-secondary mt-1">{headerData.role}</span>
                      )}
                    </div>

                    <div className="border-t border-outline mb-2" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 text-sm text-primary">
                      {fields.length === 0 && (
                        <p className="text-center text-gray-500 col-span-2">
                          No details available.
                        </p>
                      )}
                      {fields.map(({ label, value, icon }, i) => (
                        <InfoItem key={i} icon={icon} label={label} value={value} />
                      ))}
                    </div>
                  </>
                )}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};