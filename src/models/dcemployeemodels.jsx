
import { getServiceTypeInfo } from "@constants";

/**
 * Maps a raw diagnostic center employee object from the API to a UI-friendly format.
 * @param {object} apiEmployee
 * @returns {object}
 */
export const dcEmployeeModel = (apiEmployee) => {
  const { label, colorClass } = getServiceTypeInfo(apiEmployee.dc_service_type);

  return {
    id: apiEmployee.dc_employee_id,
    name: apiEmployee.employee_name || "",
    email: apiEmployee.employee_email || "",
    phone: apiEmployee.employee_mobile || "",
    address: apiEmployee.employee_address || "",
    qualification: apiEmployee.employee_qualification || "",
    yearofpassing: apiEmployee.yearofpassing || "",
    serviceType: apiEmployee.dc_service_type || "",
    serviceLabel: label,
    experience: apiEmployee.experience || "",
    serviceColorClass: colorClass,
    spId: apiEmployee.sp_id || "",
    isActive: apiEmployee.active_flag === 1,
    roles: (apiEmployee.roles || []).map((r) => r.role_name),
    raw: apiEmployee, // retain full object if needed in UI (details/edit modal)
  };
};




export const createDCEmployeeModel = (formData, { spId, createdBy } = {}) => {
  const roleIds = Array.isArray(formData.roles)
    ? formData.roles.map((role) =>
        typeof role === "object" ? role.value : role
      )
    : [];

  return {
    sp_id: spId,
    created_by: createdBy,
    employee_name: formData.employee_name,
    employee_mobile: formData.employee_mobile,
    employee_email: formData.employee_email,
    employee_address: formData.employee_address,
    employee_qualification: formData.employee_qualification,
    yearofpassing: formData.employee_experience,
    dc_service_type:
      typeof formData.dc_service_type === "object"
        ? formData.dc_service_type?.value
        : formData.dc_service_type,
    role_ids: roleIds,
  };
};




// /**
//  * Formats the payload to update a DC employee.
//  * @param {object} formData - Form data from the update drawer.
//  * @param {object} additionalData - Contains updated_by.
//  * @returns {object} Payload ready for the API.
//  */
// export const updateDCEmployeeModel = (formData = {}, { updatedBy } = {}) => {
//   console.log("Testing for update:", formData);
  
//   return {
//     employee_id: formData.employee_id || "",
//     employee_name: formData.employee_name || "",
//     employee_mobile: formData.employee_mobile || "",
//     employee_email: formData.employee_email || "",
//     employee_address: formData.employee_address || "",
//     employee_qualification: formData.employee_qualification || "",

//     // ✅ Use "yearofpassing" instead of "experience"
//     yearofpassing: formData.employee_yearofpassing || "",

//     dc_service_type:
//       typeof formData.dc_service_type === "object"
//         ? formData.dc_service_type.value
//         : formData.dc_service_type || "",

//     updated_by: updatedBy || "",
//   };
// };


/**
 * Formats the payload to update a DC employee.
 * @param {object} formData - Form data from the update drawer.
 * @param {object} additionalData - Contains updatedBy (SP ID).
 * @returns {object} Payload ready for the API.
 */
export const updateDCEmployeeModel = (formData = {}, { updatedBy } = {}) => {
  const roleIds = Array.isArray(formData.roles)
    ? formData.roles
        .map((role) => {
          const id = parseInt(role?.value, 10);
          console.log('Mapping role:', role, 'to id:', id);
          return id;
        })
        .filter((id) => Number.isInteger(id))
    : [];

  console.log('Final role_ids:', roleIds);

  return {
    employee_id: formData.employee_id || "",
    employee_name: formData.employee_name || "",
    employee_mobile: formData.employee_mobile || "",
    employee_email: formData.employee_email || "",
    employee_address: formData.employee_address || "",
    employee_qualification: formData.employee_qualification || "",
    yearofpassing: formData.employee_yearofpassing || "",
    dc_service_type:
      typeof formData.dc_service_type === "object"
        ? formData.dc_service_type.value
        : formData.dc_service_type || "",
    sp_id: updatedBy || "",
    role_ids: Array.isArray(formData.roles)
  ? formData.roles
      .map((role) => {
        const val = typeof role === "object" ? role?.value : role;
        const id = parseInt(val, 10);
        console.log('Mapping role:', role, 'to id:', id);
        return id;
      })
      .filter((id) => Number.isInteger(id))
  : []

  };
};







/**
 * Formats the payload to update a DC employee's active/inactive status.
 * @param {object} formData - Contains employee_id and employee_mobile.
 * @param {object} additionalData - Contains updated_by (e.g., spId).
 * @returns {object} Payload formatted for the API.
 */
export const updateDCEmployeeStatusModel = (formData = {}, { updatedBy } = {}) => {
  return {
    employee_id: formData.employee_id || "",
    sp_mobilenumber: formData.sp_mobile || "",
    updated_by: updatedBy || "",
  };
};




