

// import React, { useState, useEffect } from "react";
// import { Drawer, ToggleSwitch, ConfirmActionPopup } from "@components";
// import { toast } from "react-toastify";
// import { updateDCEmployee, updateDCEmployeeStatus } from "@services";
// // import { updateDCEmployeeModel } from "@models";

// const fieldConfig = [
//   { name: "employee_name", label: "Name", required: true },
//   { name: "employee_email", label: "Email", required: true },
//   { name: "employee_mobile", label: "Mobile", required: true },
//   { name: "employee_address", label: "Address", required: true },
//   { name: "employee_qualification", label: "Qualification", required: true },
//   { name: "employee_yearofpassing", label: "Year of Passing", required: true },
//   {
//     name: "dc_service_type",
//     label: "Service Type",
//     required: true,
//     type: "select",
//     options: [
//       { label: "Lab", value: "Lab" },
//       { label: "Imaging", value: "Imaging" },
//     ],
//   },
// ];

// export const UpdateDCEmployeeDrawer = ({
//   isOpen,
//   onClose,
//   onUpdate,
//   spId,
//   employee,
//   spMobileNumber
// }) => {
//   const [formData, setFormData] = useState({});
//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [isActive, setIsActive] = useState(false);
//   const [showStatusModal, setShowStatusModal] = useState(false);
//   const [pendingStatus, setPendingStatus] = useState(false);

//   useEffect(() => {
//     if (employee && isOpen) {
//       const matchedOption = fieldConfig
//         .find((f) => f.name === "dc_service_type")
//         ?.options.find((opt) => opt.value === employee.serviceType);

//       setFormData({
//         employee_id: employee.id,
//         employee_name: employee.name,
//         employee_email: employee.email,
//         employee_mobile: employee.phone,
//         employee_address: employee.address,
//         employee_qualification: employee.qualification,
//         employee_yearofpassing: employee.yearofpassing?.trim() || "",
//         dc_service_type: matchedOption || null,
//         sp_mobile: spMobileNumber || "",
//       });

//       setIsActive(employee.isActive === true);
//     }
//   }, [employee, isOpen]);

//   const handleChange = (eOrName, maybeValue) => {
//     if (typeof eOrName === "string") {
//       setFormData((prev) => ({ ...prev, [eOrName]: maybeValue }));
//     } else {
//       const { name, value } = eOrName.target;
//       setFormData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const validate = () => {
//     const newErrors = {};
//     fieldConfig.forEach(({ name, required }) => {
//       if (required && !formData[name]) {
//         newErrors[name] = "Required";
//       }
//     });
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validate()) return toast.error("Please fix validation errors.");
//     if (!spId) return toast.error("Missing SP ID.");

//     setIsLoading(true);
//     try {
//       // const payload = updateDCEmployeeModel(formData, { updatedBy: spId });
//       await updateDCEmployee(formData, { updatedBy: spId });
//       toast.success("Employee updated successfully!");
//       onUpdate?.();
//       onClose();
//     } catch (err) {
//       console.error("Update failed:", err);
//       toast.error("Failed to update employee.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleToggle = (newState) => {
//     setPendingStatus(newState);
//     setShowStatusModal(true);
//   };

//   const confirmStatusChange = async () => {
//     if (!spId || !formData.employee_id || !formData.employee_mobile) {
//       toast.error("Missing employee ID or mobile number.");
//       return;
//     }

//     try {
//       console.log("🔥 FormData before submit:", formData)

//       await updateDCEmployeeStatus(formData, { updatedBy: spId });
//       setIsActive(pendingStatus);
//       toast.success(`Employee marked as ${pendingStatus ? "Active" : "Inactive"}`);
//     } catch (err) {
//       console.error("Status update failed:", err);
//       toast.error("Failed to update status.");
//     } finally {
//       setShowStatusModal(false);
//     }
//   };

//   return (
//     <Drawer
//       isOpen={isOpen}
//       onClose={onClose}
//       title="Update DC Employee"
//       formFields={fieldConfig}
//       formData={formData}
//       errors={errors}
//       onChange={handleChange}
//       onSubmit={handleSubmit}
//       isLoading={isLoading}
//     >
//       <ToggleSwitch
//         isActive={isActive}
//         onToggle={handleToggle}
//         icon={<span className="material-icons">person</span>}
//       />
//       <ConfirmActionPopup
//         isOpen={showStatusModal}
//         onClose={() => setShowStatusModal(false)}
//         onConfirm={confirmStatusChange}
//         title={`Confirm ${pendingStatus ? "Activation" : "Suspension"}`}
//         message={`Are you sure you want to ${pendingStatus ? "activate" : "suspend"} this employee?`}
//         note={`This will ${pendingStatus ? "restore" : "restrict"} access immediately.`}
//         actionLabel={pendingStatus ? "Activate" : "Suspend"}
//         variant={pendingStatus ? "success" : "danger"}
//       />
//     </Drawer>
//   );
// };


import React, { useState, useEffect } from "react";
import { Drawer, ToggleSwitch, ConfirmActionPopup } from "@components";
import { toast } from "react-toastify";
import {
  updateDCEmployee,
  updateDCEmployeeStatus,
  getDCRoles
} from "@services";
import { HiOutlineBriefcase } from "react-icons/hi";

export const UpdateDCEmployeeDrawer = ({
  isOpen,
  onClose,
  onUpdate,
  spId,
  employee,
  spMobileNumber
}) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [pendingStatus, setPendingStatus] = useState(false);
  const [roleOptions, setRoleOptions] = useState([]);
  const [isFormInitialized, setIsFormInitialized] = useState(false);

  // Fetch roles when drawer opens
  useEffect(() => {
    if (isOpen) {
      getDCRoles()
        .then((roles) => {
          const mapped = roles.map((r) => {
            const label = r.label.replace(/_/g, " ").toUpperCase();
            const raw = r.label.toLowerCase();

            const serviceType = raw.includes("lab")
              ? "Lab"
              : raw.includes("image")
              ? "Imaging"
              : "General";

            return {
              label,
              value: r.value, // role_id
              raw,
              original: r.label,
              serviceType
            };
          });

          setRoleOptions(mapped);
        })
        .catch((err) => {
          console.error(err);
          toast.error("Failed to load roles.");
        });
    }
  }, [isOpen]);

  // Prefill form once roles + employee are ready
  useEffect(() => {
    if (!isOpen || !employee || roleOptions.length === 0 || isFormInitialized) return;

    const serviceOptions = [
      { label: "Lab", value: "Lab" },
      { label: "Imaging", value: "Imaging" }
    ];

    const serviceOpt =
      serviceOptions.find((opt) => opt.value === employee.serviceType) ??
      { label: employee.serviceType, value: employee.serviceType };

const selectedRoles = (employee.roles || []).map((roleObj) => {
  const roleName = typeof roleObj === "string"
    ? roleObj
    : roleObj.role_name;

  return roleOptions.find(
    (opt) => opt.original === roleName
  );
}).filter(Boolean);

const uniqueRoles = selectedRoles.filter(
  (role, index, self) =>
    index === self.findIndex((r) => r.value === role.value)
);
    setFormData({
      employee_id: employee.id,
      employee_name: employee.name,
      employee_email: employee.email,
      employee_mobile: employee.phone,
      employee_address: employee.address,
      employee_qualification: employee.qualification,
      employee_yearofpassing: employee.yearofpassing,
      dc_service_type: serviceOpt,
      roles: uniqueRoles,
      sp_mobile: spMobileNumber || ""
    });

    setIsActive(employee.isActive === true);
    setIsFormInitialized(true);
  }, [employee, roleOptions, isOpen, spMobileNumber, isFormInitialized]);

  // Reset state when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({});
      setErrors({});
      setRoleOptions([]);
      setIsFormInitialized(false);
    }
  }, [isOpen]);

  // Filter role options based on selected service type
  const filteredRoles = roleOptions.filter((role) => {
    const selectedService = formData.dc_service_type?.value;
    if (!selectedService) return true;
    return role.serviceType === selectedService;
  });

  // Update selected roles when service type changes
  useEffect(() => {
    if (!formData.dc_service_type) return;

    const selectedService = formData.dc_service_type.value;
    const validRoles = roleOptions.filter(
      (r) => r.serviceType === selectedService
    );

    if (formData.roles?.length) {
      const filteredSelectedRoles = formData.roles.filter((role) =>
        validRoles.some((opt) => opt.value === role.value)
      );

      if (filteredSelectedRoles.length !== formData.roles.length) {
        setFormData((prev) => ({
          ...prev,
          roles: filteredSelectedRoles
        }));
      }
    }
  }, [formData.dc_service_type, roleOptions]);

  const handleChange = (e, val) => {
    if (typeof e === "string") {
      setFormData((prev) => ({ ...prev, [e]: val }));
    } else {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    const requiredFields = [
      "employee_name",
      "employee_email",
      "employee_mobile",
      "employee_address",
      "employee_qualification",
      "employee_yearofpassing",
      "dc_service_type",
      "roles"
    ];
    const newErrors = {};
    requiredFields.forEach((field) => {
      if (
        !formData[field] ||
        (Array.isArray(formData[field]) && formData[field].length === 0)
      ) {
        newErrors[field] = "Required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return toast.error("Fix validation errors.");
    if (!spId) return toast.error("Missing SP ID.");

    setIsLoading(true);
    try {
      console.log("Form data before Submission", formData);
      
      await updateDCEmployee(formData, { updatedBy: spId });
      toast.success("Employee updated successfully!");
      onUpdate?.();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update employee.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = (newState) => {
    setPendingStatus(newState);
    setShowStatusModal(true);
  };

  const confirmStatusChange = async () => {
    if (!spId || !formData.employee_id) {
      toast.error("Missing employee ID.");
      return;
    }

    try {
      await updateDCEmployeeStatus(formData, { updatedBy: spId });
      setIsActive(pendingStatus);
      toast.success(`Employee marked as ${pendingStatus ? "Active" : "Inactive"}`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status.");
    } finally {
      setShowStatusModal(false);
    }
  };

  const fieldConfig = [
    { name: "employee_name", label: "Name", required: true },
    { name: "employee_email", label: "Email", required: true },
    { name: "employee_mobile", label: "Mobile", required: true },
    { name: "employee_address", label: "Address", required: true },
    { name: "employee_qualification", label: "Qualification", required: true },
    { name: "employee_yearofpassing", label: "Year of Passing", required: true },
    {
      name: "dc_service_type",
      label: "Service Type",
      required: true,
      type: "select",
      options: [
        { label: "Lab", value: "Lab" },
        { label: "Imaging", value: "Imaging" }
      ]
    },
    {
      name: "roles",
      label: "Roles",
      required: true,
      type: "multi-select",
      options: filteredRoles
    }
  ];

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Update DC Employee"
      formFields={fieldConfig}
      formData={formData}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isLoading={isLoading}
    >
      <ToggleSwitch
        isActive={isActive}
        onToggle={handleToggle}
        icon={<HiOutlineBriefcase />}
      />
      <ConfirmActionPopup
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        onConfirm={confirmStatusChange}
        title={`Confirm ${pendingStatus ? "Activate" : "Suspend"}`}
        message={`Proceed to ${pendingStatus ? "activate" : "suspend"} this employee?`}
        actionLabel={pendingStatus ? "Activate" : "Suspend"}
        variant={pendingStatus ? "success" : "danger"}
      />
    </Drawer>
  );
};

