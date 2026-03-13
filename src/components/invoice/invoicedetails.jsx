import React, { Fragment, useRef } from "react";
import html2pdf from "html2pdf.js";
import { LOGO } from "@assets";
import { ButtonDark, ButtonLight } from "@components";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild
} from "@headlessui/react";
import { X } from "lucide-react";

export const InvoiceDetails = ({ isOpen, onClose, data }) => {
  const invoiceRef = useRef();

  const handleDownload = () => {
    const element = invoiceRef.current;
    const opt = {
      margin: 0.5,
      filename: `${data.patient.name.replace(/\s/g, "_")}_Invoice.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="transition ease-out duration-300"
              enterFrom="opacity-0 scale-95 translate-y-4"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="transition ease-in duration-200"
              leaveFrom="opacity-100 scale-100 translate-y-0"
              leaveTo="opacity-0 scale-95 translate-y-4"
            >
              <DialogPanel className="w-full max-w-4xl transform overflow-visible rounded-xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <button
                  onClick={onClose}
                  className="absolute top-2 right-4 text-gray-500 hover:text-gray-800"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Invoice Content */}
                <div ref={invoiceRef} className="text-sm font-primary font-[Roboto] pb-6 pt-4">
                  {/* Header */}
                  <div className="flex justify-between items-start border-b border-gray-200 pb-4 mb-6">
                    <div>
                      <img src={LOGO} alt="Logo" className="w-40 h-15 mb-1" />
                      <p className="text-xs font-secondary">
                        Invoice num: <strong className="font-heading">{data.invoiceNum}</strong>
                      </p>
                    </div>
                    <div className="font-secondary text-right">
                      <p>
                        <strong className="font-heading mb-2 inline-block mr-1">Date:</strong> {data.date}
                      </p>
                      <p>
                        <strong className="font-heading inline-block mr-1">Time:</strong> {data.time}
                      </p>
                    </div>

                  </div>

                  {/* Patient & Service */}
                  <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <h2 className="text-sm font-semibold font-heading mb-2">Subscriber</h2>
                      <p className="text-primary font-medium mb-1">
                        {data.patient.name}, {data.patient.age} | {data.patient.gender}
                      </p>
                      <p className="text-sm mb-1">{data.patient.address}</p>
                      <p className="text-sm">{data.patient.phone}</p>
                    </div>

                    <div className="flex-1 flex justify-end">
                      <div className="text-left">
                        <h2 className="text-sm font-semibold font-heading mb-2">Service</h2>
                        <p className="text-primary font-medium mb-1">{data.service.title}</p>
                        <p className="text-sm mb-1">{data.service.package}</p>
                        <p className="text-sm">{data.service.type}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description Table */}
                  <table className="w-full text-left text-sm border-t border-b border-gray-200 my-6">
                    <thead className="bg-primaryLight font-heading">
                      <tr>
                        <th className="p-3 font-semibold">Description</th>
                        <th className="p-3 font-semibold">Package</th>
                        <th className="p-3 font-semibold">Cost (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-100">
                        <td className="p-3">{data.description.name}</td>
                        <td className="p-3">{data.description.package}</td>
                        <td className="p-3">{data.description.cost}</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Footer */}
                  <div className="flex flex-col sm:flex-row justify-between gap-4 text-xs font-secondary">
                    <p>
                      Referred Doctor: <span className="text-primary font-medium">{data.referredDoctor}</span>
                    </p>
                    <p>
                      Mode of Payment: <span className="text-primary font-medium">{data.paymentMode}</span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex justify-center gap-3">
                  <ButtonLight className="py-1 px-2">Electronic</ButtonLight>
                  <ButtonDark onClick={handleDownload} className="py-1 px-2">
                    Download PDF
                  </ButtonDark>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
