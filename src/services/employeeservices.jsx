import { apiCall } from "@utils";
import { employeeModel, createEmployeeModel, updateEmployeeModel } from "@models";

/**
 * Fetches the list of employees for the current service provider.
 * @param {string} spMobileNumber - The mobile number of the service provider.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of formatted employee objects.
 */
export const getEmployees = async (spMobileNumber) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/employeelist/",
    params: {
      sp_mobilenumber: spMobileNumber,
    },
  });

  // Safely access the employees array from the response,
  // map each item through the model, or return an empty array if it doesn't exist.
  return (response?.employees || []).map(employeeModel);
};

/**
 * Creates a new employee by sending data to the API.
 * @param {object} formData - The raw form data from the component's state.
 * @param {object} additionalData - Contains spMobileNumber, spId, and serviceType.
 * @returns {Promise<object>} A promise that resolves with the API response.
 */
export const createEmployee = async (formData, additionalData) => {
  // Use the model to transform the component data into the API payload
  const payload = createEmployeeModel(formData, additionalData);

  const response = await apiCall({
    method: "post",
    url: "/spapistore/employeecreate/",
    data: payload,
  });
  return response;
};

/**
 * Fetches the detailed profile for a single employee.
 * @param {string} spMobileNumber - The service provider's mobile number.
 * @param {string} employeeMobile - The employee's mobile number.
 * @returns {Promise<object>} A promise that resolves with the formatted employee object.
 */
export const getEmployeeDetails = async (spMobileNumber, employeeMobile) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/employeeview/",
    params: {
      sp_mobilenumber: spMobileNumber,
      employee_mobile: employeeMobile,
    },
  });
  // The API returns a single object, not in an array, so we model it directly.
  return employeeModel(response);
};

/**
 * Updates an existing employee by sending data to the API.
 * @param {object} formData - The raw form data from the component's state.
 * @param {object} additionalData - Contains employeeId, spMobileNumber, spId, etc.
 * @returns {Promise<object>} A promise that resolves with the API response.
 */
export const updateEmployee = async (formData, additionalData) => {

  const payload = updateEmployeeModel(formData, additionalData);

  const response = await apiCall({
    method: "put", // Assuming POST, could be PUT or PATCH
    url: "/spapistore/employeeupdate/", // Assumed endpoint for updates
    data: payload,
  });
  return response;
};