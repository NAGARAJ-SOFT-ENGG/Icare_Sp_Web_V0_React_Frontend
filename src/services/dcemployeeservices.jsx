import { apiCall } from "@utils";
import { createDCEmployeeModel, dcEmployeeModel } from "@models";
import { updateDCEmployeeModel } from "@models";
import { updateDCEmployeeStatusModel } from "@models";



/**
 * Fetches the list of employees for the current service provider.
 * @param {string} spMobileNumber - The mobile number of the service provider.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of formatted employee objects.
 */
export const getDcEmployees = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/employees/list",
    params: {
      sp_id: sp_id,
    },
  });

  return (response || []).map(dcEmployeeModel);
};


/**
 * Sends a POST request to create a diagnostic center employee.
 * @param {object} formData - The drawer's state/form values.
 * @param {object} additionalData - Contains spId and createdBy (usually spId from sign-in).
 * @returns {Promise<object>} - API response.
 */
export const createDCEmployee = async (formData, additionalData) => {
  const payload = createDCEmployeeModel(formData, additionalData);
    console.log("Payload sent to API:", payload);

  const response = await apiCall({
    method: "post",
    url: "/spapistore/employee/create",
    data: payload,
  });

  return response;
};




// /**
//  * Sends a PUT request to update a DC employee.
//  * @param {object} formData - The drawer's form values.
//  * @param {object} additionalData - Contains updated_by (typically spId).
//  * @returns {Promise<object>} - API response.
//  */
// export const updateDCEmployee = async (formData, additionalData) => {
//   const payload = updateDCEmployeeModel(formData, additionalData);

//   const response = await apiCall({
//     method: "put",
//     url: "/spapistore/dcemployee/update",
//     data: payload,
//   });

//   return response;
// };

/**
 * Sends a PUT request to update a DC employee.
 * @param {object} formData - The drawer's form values.
 * @param {object} additionalData - Contains updated_by (typically spId).
 * @returns {Promise<object>} - API response.
 */
export const updateDCEmployee = async (formData, additionalData) => {
  const payload = updateDCEmployeeModel(formData, additionalData);
  console.log("On Api Hit", payload);
  
  const response = await apiCall({
    method: "put",
    url: "/spapistore/employee/update",
    data: payload,
  });

  return response;
};




/**
 * Sends a POST request to update a DC employee's active/inactive status.
 * @param {object} formData - Raw formData containing employee_id, employee_mobile.
 * @param {object} additionalData - Contains updated_by (e.g., spId).
 * @returns {Promise<object>} - API response.
 */
export const updateDCEmployeeStatus = async (formData, additionalData) => {
  const payload = updateDCEmployeeStatusModel(formData, additionalData);

  const response = await apiCall({
    method: "put",
    url: "/spapistore/dcemployee/status",
    data: payload,
  });

  return response;
};


/**
 * Fetches list of available DC roles.
 * @returns {Promise<Array<{ label: string, value: number }>>}
 */
export const getDCRoles = async () => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/roles/",
  });

  return (response?.roles || []).map((role) => ({
    label: role.role_name,
    value: role.role_id,
  }));
};