import { getServiceTypeInfo } from "@constants";

/**
 * Maps a raw employee object from the API to a standardized format for the UI.
 */
export const employeeModel = (apiEmployee) => {
  const { label, colorClass } = getServiceTypeInfo(apiEmployee.employee_category_type);

  return {
    id: apiEmployee.employee_id,
    name: apiEmployee.employee_name,
    email: apiEmployee.employee_email,
    phone: apiEmployee.employee_mobile,
    address: apiEmployee.employee_address,
    qualification: apiEmployee.employee_qualification,
    experience: apiEmployee.employee_experience_years || apiEmployee.employee_experience,
    categoryType: apiEmployee.employee_category,
    serviceType: apiEmployee.employee_service_type,
    serviceSubtype: apiEmployee.employee_service_subtype,
    yearOfPassing: apiEmployee.employee_yearofpassing,
    isActive: apiEmployee.active_flag === "1",

    // UI fields
    image: "",
    tag: apiEmployee.active_flag === "1" ? "Active" : "Inactive",
    education: apiEmployee.employee_qualification,
    serviceLabel: label, // Simplified UI label
    serviceColorClass: colorClass, // Color for dot
  };
};



/**
 * Maps the form data from the AddEmployeeDrawer to the API payload for creating an employee.
 * This centralizes the data transformation logic, keeping the component clean.
 * @param {object} formData - The raw form data from the component's state.
 * @param {object} additionalData - Contains spMobileNumber, spId, and serviceType.
 * @returns {object} The formatted payload for the API.
 */
export const createEmployeeModel = (formData, additionalData) => {
  const { spMobileNumber, spId, serviceCategory, serviceType, subtype, documents } = additionalData;

  return {
    sp_mobilenumber: spMobileNumber,
    sp_id: spId,
    employee_name: formData.name,
    employee_email: formData.email,
    employee_mobile: formData.mobile,
    employee_address: formData.address,
    employee_qualification: formData.qualification,
    employee_yearofpassing: formData.yearOfPassing,
    // employee_experience: formData.experience.includes('years') ? formData.experience : `${formData.experience} years`,
    employee_category_type: serviceCategory?.service_category_id || "",
    employee_service_type_ids: serviceType?.service_type_id || "",
    employee_service_subtype_ids: subtype?.service_subtype_id || "",
    document: documents,
  };
};

/**
 * Maps the form data from the UpdateEmployeeDrawer to the API payload for updating an employee.
 * @param {object} formData - The raw form data from the component's state.
 * @param {object} additionalData - Contains employeeId, spMobileNumber, spId, etc.
 * @returns {object} The formatted payload for the API.
 */
export const updateEmployeeModel = (formData, additionalData) => {
  const {
    employeeId,
    spMobileNumber,
    spId,
    serviceCategory,
    serviceType,
    subtype,
    documents,
  } = additionalData;

  return {
    sp_employee_id: employeeId,
    sp_mobilenumber: spMobileNumber,
    sp_id: spId,
    employee_name: formData.name,
    employee_email: formData.email,
    employee_mobile: formData.mobile,
    employee_address: formData.address,
    employee_qualification: formData.qualification,
    // employee_experience: formData.experience.includes('years') ? formData.experience : `${formData.experience} years`,
    employee_yearofpassing: formData.yearOfPassing,
    employee_category_type: serviceCategory?.service_category_id || "",
    employee_service_type_ids: serviceType?.service_type_id || "",
    employee_service_subtype_ids: subtype?.service_subtype_id || "",
    document: documents,
    // Assuming you might need to send the active flag as well
    // active_flag: formData.isActive ? "1" : "0",
  };
};
