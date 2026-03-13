import React, { useEffect, useState } from "react";
import { Drawer, Input } from "@components";
import { addDcCatalogItem } from "@services";

export const DcPackageUpdateDrawer = ({
  isOpen,
  onClose,
  initialData,
  centerId,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    rate: "",
    discount_percent: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        rate: initialData?.rate ?? "",
        discount_percent: initialData?.discount_percent ?? "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const rate = parseFloat(formData.rate || 0);
      const discount = parseFloat(formData.discount_percent || 0);

      const payload = {
        items: [
          {
            item_id: initialData?.item_id || initialData?.id,
            item_type: initialData?.item_type,
            center_id: centerId,
            rate,
            discount_percent: discount,
            home_collection: initialData?.home_collection || false,
          },
        ],
      };

      await addDcCatalogItem(payload);
      onSuccess?.();
      onClose();
    } catch (err) {
      console.error("Update failed", err);
      setErrors({ submit: "Failed to update. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  if (!initialData) return null;

  // Calculate final price dynamically
  const rate = parseFloat(formData.rate || 0);
  const discount = parseFloat(formData.discount_percent || 0);
  const finalPrice = rate - (rate * discount) / 100;

  const readOnlyFields = [
    { label: "Item Name", value: initialData.item_name },
    { label: "Type", value: initialData.item_type },
    { label: "Category", value: initialData.item_type_category },
    {
      label: "Home Collection",
      value: initialData.home_collection ? "Yes" : "No",
    },
  ];

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit Package — ${initialData.item_name}`}
      formFields={[
        {
          name: "rate",
          label: "Rate",
          type: "number",
          required: true,
        },
        {
          name: "discount_percent",
          label: "Discount (%)",
          type: "number",
          required: true,
        },
      ]}
      formData={formData}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isLoading={isLoading}
    >
      {/* Final Price */}
      <div className="my-2 text-sm font-semibold text-gray-700">
        Final Price:{" "}
        <span className="text-primary font-bold">
          ₹{isNaN(finalPrice) ? "—" : finalPrice.toFixed(2)}
        </span>
      </div>

      {/* Read-only Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {readOnlyFields.map((field, idx) => (
          <div key={idx}>
            <label className="text-sm text-gray-600 block mb-1">{field.label}</label>
            <div className="border rounded px-3 py-2 bg-gray-50 text-gray-800">
              {field.value || "—"}
            </div>
          </div>
        ))}
      </div>
    </Drawer>
  );
};
