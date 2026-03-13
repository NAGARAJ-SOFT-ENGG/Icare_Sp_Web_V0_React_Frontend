import React, { useState, useEffect } from "react";
import { HiOutlineMap, HiOutlineCalendar, HiOutlineTag, HiOutlineEnvelope, HiOutlineBookOpen, HiOutlineBriefcase } from "react-icons/hi2";
import { FaHospital } from "react-icons/fa";
import { getEmployeeDetails } from "@services";
import { EmployeeDetailsView } from "@components"; // path to your dynamic component

export const EmployeeDetails = ({
  isOpen,
  onClose,
  employee: initialEmployee,
  onEdit,
  spMobileNumber,
}) => {
  const [detailedEmployee, setDetailedEmployee] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      if (isOpen && initialEmployee?.phone && spMobileNumber) {
        setIsLoading(true);
        setError(null);
        try {
          const data = await getEmployeeDetails(spMobileNumber, initialEmployee.phone);
          setDetailedEmployee(data);
        } catch (err) {
          setError("Failed to load employee details.");
          console.error(err);
        } finally {
          setIsLoading(false);
        }
      } else if (isOpen) {
        setError("Required information to fetch details is missing.");
      }
    };

    fetchDetails();
  }, [isOpen, initialEmployee?.phone, spMobileNumber]);

  // Prepare dynamic fields for the dynamic component
  const fields = detailedEmployee
    ? [
        { label: "Address", value: detailedEmployee.address, icon: HiOutlineMap },
        { label: "Email", value: detailedEmployee.email, icon: HiOutlineEnvelope },
        { label: "Country", value: detailedEmployee.country, icon: FaHospital },
        { label: "Experience (years)", value: detailedEmployee.experience, icon: HiOutlineBriefcase },
        { label: "Qualification", value: detailedEmployee.qualification, icon: HiOutlineBookOpen },
        { label: "Specialization", value: detailedEmployee.specialization, icon: HiOutlineBriefcase },
        { label: "Category", value: detailedEmployee.categoryType, icon: HiOutlineBriefcase },
        { label: "Service Type", value: detailedEmployee.serviceType, icon: HiOutlineBriefcase },
        { label: "Sub-Service Type", value: detailedEmployee.serviceSubtype, icon: HiOutlineBriefcase },
        { label: "Joining Date", value: detailedEmployee.joiningDate, icon: HiOutlineCalendar },
        { label: "Tag", value: detailedEmployee.tag, icon: HiOutlineTag },
      ].filter(item => item.value !== undefined && item.value !== null && item.value !== "")
    : [];

  const headerData = detailedEmployee
    ? {
        name: detailedEmployee.name,
        phone: detailedEmployee.phone,
        role: detailedEmployee.role,
        image: detailedEmployee.image,
      }
    : {};

  return (
    <EmployeeDetailsView
      isOpen={isOpen}
      onClose={onClose}
      onEdit={(emp) => {
        const merged = { ...initialEmployee, ...detailedEmployee };
        onEdit(merged);
      }}
      headerData={headerData}
      fields={fields}
      isLoading={isLoading}
      error={error}
    />
  );
};
