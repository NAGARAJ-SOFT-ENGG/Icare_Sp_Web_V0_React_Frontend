import React, { useState, useEffect } from "react";
import { Drawer } from "@components";
import { toast } from "react-toastify";
import { createDCEmployee, getDCRoles } from "@services";

export const AddDCEmployeeDrawer = ({ isOpen, onClose, onSuccess, spId }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [roleOptions, setRoleOptions] = useState([]);

useEffect(() => {
  if (isOpen) {
    getDCRoles()
      .then((mapped) => {
        // mapped = [{ label: role_name, value: role_id }]
       const updated = mapped.map((r) => ({
  label: r.label.replace(/_/g, " ").toUpperCase(),
  value: r.value,
  raw: r.label.toLowerCase(),
}));
        setRoleOptions(updated);
      })
      .catch((err) => {
        console.error("Error loading roles:", err);
        toast.error("Failed to load roles.");
      });
  }
}, [isOpen]);




  const handleChange = (eOrName, maybeValue) => {
    if (typeof eOrName === "string") {
      setFormData((prev) => ({ ...prev, [eOrName]: maybeValue }));
    } else {
      const { name, value } = eOrName.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    const newErrors = {};
    fieldConfig.forEach(({ name, required }) => {
      if (required && !formData[name]) {
        newErrors[name] = "Required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return toast.error("Please fix validation errors.");

    if (!spId || typeof spId !== "string" || !spId.trim()) {
      toast.error("Missing SP ID. Please re-login or check credentials.");
      return;
    }

    setIsLoading(true);
    try {
        console.log("Roles selected:", formData.roles);
      await createDCEmployee(formData, {
        spId: spId.trim(),
        createdBy: spId.trim(),
      });
      onSuccess?.();
      onClose();
      setFormData({});
    } catch (err) {
      console.error("Server error creating employee", err);
      toast.error("Failed to create employee.");
    } finally {
      setIsLoading(false);
    }
  };

const filteredRoles = roleOptions.filter((role) => {
  const roleLabel = role?.label?.toLowerCase() || "";
  if (formData.dc_service_type === "Lab") {
    return roleLabel.includes("lab");
  } else if (formData.dc_service_type === "Imaging") {
    return roleLabel.includes("image");
  }
  return true;
});


  const fieldConfig = [
    { name: "employee_name", label: "Name", required: true },
    { name: "employee_email", label: "Email", required: true },
    { name: "employee_mobile", label: "Mobile", required: true },
    { name: "employee_address", label: "Address", required: true },
    { name: "employee_qualification", label: "Qualification", required: true },
    {
      name: "employee_experience",
      label: "Year of Passing",
      required: true,
    },
    {
      name: "dc_service_type",
      label: "Service Type",
      required: true,
      type: "select",
      options: [
        { label: "Lab", value: "Lab" },
        { label: "Imaging", value: "Imaging" },
      ],
    },
    {
      name: "roles",
      label: "Roles",
      required: true,
      type: "multi-select",
      options: filteredRoles,
    },
  ];

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Add DC Employee"
      formFields={fieldConfig}
      formData={formData}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isLoading={isLoading}
    />
  );
};
