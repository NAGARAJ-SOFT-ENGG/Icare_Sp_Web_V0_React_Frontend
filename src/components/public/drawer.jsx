// components/DynamicDrawer.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ButtonDark, Input } from "@components";
import { FiX } from "react-icons/fi"; // Assuming FiX is used for the close button, though 'x' is currently used
import { DropdownSelect } from "@components"; // Assuming DropdownSelect is used
import { TimePickerInput } from "@components";

export const Drawer = ({
  isOpen,
  onClose,
  title,
  formFields = [],
  formData = {},
  errors = {},
  onChange,
  onSubmit,
  isLoading = false,
  footer,
  children, // Accept children
  submitButtonVisible = true, // New prop: default to true
}) => {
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
              <h2 className="text-xl font-semibold text-primary">{title}</h2>
              <button
                onClick={onClose}
                className="text-xl font-bold text-gray-500 hover:text-red-500"
              >
                {/* Using a simple 'x' for close button, FiX could be used if imported and styled */}
                ×
              </button>
            </div>

            {/* Render toggle switch or other custom content */}
            {children}

            {/* The form section. onSubmit is passed to the form */}
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-0 my-3">
                {formFields.map((field) => {
                  const fieldValue = formData[field.name] ?? (field.type === "multi-select" ? [] : "");

                  if (field.type === "select" || field.type === "multi-select") {

                    return (
                      <DropdownSelect
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        options={field.options || []}
                        value={fieldValue}
                        required={field.required}
                        error={errors[field.name]}
                        onChange={onChange}
                        isMulti={field.type === "multi-select"} // ✅ Add this prop
                      />
                    );
                  }

                  if (field.type === "date" && field.name === "start_date" || field.name === "end_date") { // <--- TARGETING YOUR DATE INPUT
                    return (
                      <div key={field.name}>
                        <label className="block text-sm text-gray-700 mb-1">
                          {field.label} {field.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        {/* TEMPORARY BARE INPUT FOR DEBUGGING */}
                        <Input
                          type="date"
                          name={field.name}
                          value={formData[field.name]} // Use formData directly for simplicity in this test
                          onChange={onChange}
                        />
                        {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
                      </div>
                    );
                  }

                  return (
                    <Input
                      key={field.name}
                      label={field.label}
                      name={field.name}
                      type={field.type || "text"}
                      value={fieldValue}
                      onChange={onChange}
                      required={field.required}
                      error={errors[field.name]}
                      step="60"
                    />
                  );
                })}

              </div>

              {/* Conditionally render the default submit button */}
              {!footer && submitButtonVisible && (
                <div className="pt-6 flex justify-end">
                  <ButtonDark type="submit" className="px-6 py-2" disabled={isLoading}>
                    {isLoading ? "Submitting..." : "Submit"}
                  </ButtonDark>
                </div>
              )}
            </form>
            {/* Render custom footer if provided */}
            {footer && <div className="pt-6 text-end">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
