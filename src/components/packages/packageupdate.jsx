import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input, ButtonDark } from "@components";
import { buildUpdatePackagePayload } from "@models"; // Adjust relative path as needed
import { updatePackage } from "@services";
import { toast } from "react-toastify";

const durations = [1, 8, 12, 24];
const frequencies = [
  { label: "Daily", days: 1 },
  { label: "Weekly", days: 7 },
  { label: "Monthly", days: 30 },
  { label: "100 Days", days: 100 },
];

export const UpdatePackageDrawer = ({ isOpen, onClose, initialData, onUpdate }) => {
  console.log("UpdatePackageDrawer initialData:", initialData);

  const [formData, setFormData] = useState({
    service_package_name: "",
    rate: "",
    discount: "",
  });
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedFrequency, setSelectedFrequency] = useState("");
  const [homeVisit, setHomeVisit] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        service_package_name: initialData.service_package_name || "",
        rate: initialData.rate || "",
        discount: initialData.discount || "",
        // visittype: initialData.visittype || "Home",
      });

      const parsedDuration = parseInt(initialData.session_time);
      setSelectedDuration(isNaN(parsedDuration) ? null : parsedDuration);
      setSelectedFrequency(initialData.session_frequency || "");
      setHomeVisit(initialData.visittype?.toLowerCase() === "home");
    }
  }, [initialData]);

  const calculatePrice = (rate, selectedDuration, freqDays, discount) => {
    const total = rate * selectedDuration * freqDays;
    return (total * (1 - discount / 100)).toFixed(2);
  };

  const handleFormChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  

  const handleSubmit = async () => {
    if (!formData.service_package_name.trim()) {
      toast.error("Package name is required");
      return;
    }
    if (!selectedDuration) {
      toast.error("Please select a duration");
      return;
    }
    if (!selectedFrequency) {
      toast.error("Please select a frequency");
      return;
    }
    if (formData.rate === "" || isNaN(formData.rate) || formData.rate < 0) {
      toast.error("Please enter a valid rate");
      return;
    }
    if (formData.discount === "" || isNaN(formData.discount) || formData.discount < 0) {
      toast.error("Please enter a valid discount");
      return;
    }

    const freqDays = frequencies.find((f) => f.label === selectedFrequency)?.days || 1;

    const price = calculatePrice(formData.rate, selectedDuration, freqDays, formData.discount);

    const updatedPackage = {
      ...initialData,
      ...formData,
      session_time: `${selectedDuration}`,
      session_frequency: selectedFrequency,
      visittype: homeVisit ? "Home" : "Clinic",
      package_price: price,
      service_type_id: initialData.service_type_id || "",       // ⬅️ fallback to empty string
      service_subtype_id: initialData.service_subtype_id || "", // ⬅️ fallback to empty string
    };


    try {
      setIsLoading(true);

      // Build payload using model
      const payload = buildUpdatePackagePayload(updatedPackage);

      // Call service to update
      await updatePackage(payload);

      toast.success("Package updated successfully");
      onUpdate(updatedPackage);
      onClose();
    } catch (error) {
      console.error("Update failed:", error);
      toast.error("Failed to update package");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/40 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-xl bg-white h-full shadow-lg p-6 overflow-y-auto rounded-l-xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-primary">Update Package</h2>
              <button onClick={onClose} className="text-2xl font-bold">
                ×
              </button>
            </div>

            {/* Disabled Package Name */}
            <Input
              label="Package Name"
              value={formData.service_package_name}
              disabled
            />

            {/* Disabled Home Visit */}
            <label className="flex items-center gap-2 my-4 cursor-not-allowed ">
              <span>Home Visit</span>
              <input
                type="checkbox"
                checked={homeVisit}
                disabled
              />
            </label>

            {/* Disabled Duration Buttons */}
            <div className="mt-4 opacity-50 pointer-events-none">
              <p className="font-semibold mb-1">Duration</p>
              <div className="flex gap-2 flex-wrap">
                {durations.map((h) => (
                  <button
                    key={h}
                    className={`px-3 py-1 rounded border ${selectedDuration === h ? "bg-primary text-white" : ""
                      }`}
                  >
                    {h} Hr
                  </button>
                ))}
              </div>
            </div>

            {/* Disabled Frequency Buttons */}
            <div className="mt-4 mb-4 opacity-50 pointer-events-none">
              <p className="font-semibold mb-1">Frequency</p>
              <div className="flex gap-2 flex-wrap">
                {frequencies.map((f) => (
                  <button
                    key={f.label}
                    className={`px-3 py-1 rounded border ${selectedFrequency === f.label ? "bg-primary text-white" : ""
                      }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Editable Inputs Moved to Bottom */}
            <Input
              label="Session Price (₹)"
              type=""
              className="mt-4"
              value={formData.rate}
              onChange={(e) => handleFormChange("rate", Number(e.target.value))}
            />

            <Input
              label="Discount (%)"
              type=""
              className="mt-4 border border-gray-300 rounded px-3 py-2"
              value={formData.discount}
              onChange={(e) => handleFormChange("discount", Number(e.target.value))}
            />

            <div className="text-center pt-6">
              <ButtonDark
                className="py-2 px-6"
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? "Updating..." : "Update Package"}
              </ButtonDark>
            </div>


          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
