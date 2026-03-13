import { apiCall } from "@utils";
import { updateServiceAcceptanceModel, reassignServiceModel } from "@models";

const BASE_URL = "/spapistore";

/**
 * Fetches the list of new service orders for a service provider.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @returns {Promise<object>} The API response containing the list of appointments.
 */
export const getNewOrdersList = async (sp_mobilenumber) => {
    const response = await apiCall({
        method: "get",
        url: `${BASE_URL}/newservicelist/`,
        params: {
            sp_mobilenumber: sp_mobilenumber || "",
        },
    });
    return response || {};
};

/**
 * Fetches employees by service type for assignment.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @param {string} service_subtype_name - The service subtype to filter employees by.
 * @returns {Promise<Array<object>>} The API response containing the list of employees.
 */
export const getEmployeesByServiceType = async (
  sp_mobilenumber,
  service_subtype_name
) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/employeebyservicetype/`,
    params: {
      sp_mobilenumber: sp_mobilenumber || "",
      service_subtype_name: service_subtype_name || "",
    },
  });
  return response || [];
};

/**
 * Updates the status of a service appointment (e.g., accepts or declines).
 * @param {object} order - The full order object.
 * @param {string} status - The new status, e.g., "Accepted" or "Declined".
 * @param {object} options - Optional parameters like employeeId and remarks.
 * @returns {Promise<object>} The API response.
 */
export const updateServiceAcceptance = async (order, status, options) => {
  const payload = updateServiceAcceptanceModel(order, status, options);
  return await apiCall({
    method: "put",
    url: `${BASE_URL}/serviceacceptance/`,
    data: payload,
  });
};

/**
 * Fetches the list of ongoing service orders for a service provider.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @returns {Promise<object>} The API response containing the list of appointments.
 */
export const getOngoingOrdersList = async (sp_mobilenumber) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/ongoingservicelist/`,
    params: {
      sp_mobilenumber: sp_mobilenumber || "",
    },
  });
  return response || {};
};

/**
 * Reassigns an employee for a service appointment.
 * @param {object} order - The full order object.
 * @param {string} newEmployeeId - The ID of the new employee to be assigned.
 * @param {string} [remarks] - Optional remarks for the reassignment.
 * @returns {Promise<object>} The API response.
 */
export const reassignService = async (order, newEmployeeId, remarks) => {
  const payload = reassignServiceModel(order, newEmployeeId, remarks);
  return await apiCall({
    method: "put",
    url: `${BASE_URL}/servicereassign/`,
    data: payload,
  });
};

/**
 * Fetches the list of upcoming service orders for a service provider.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @returns {Promise<object>} The API response containing the list of appointments.
 */
export const getUpcomingOrdersList = async (sp_mobilenumber) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/upcomingservicelist/`,
    params: {
      sp_mobilenumber: sp_mobilenumber || "",
    },
  });
  return response || {};
};

/**
 * Fetches the list of completed service orders for a service provider.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @returns {Promise<object>} The API response containing the list of appointments.
 */
export const getCompletedOrdersList = async (sp_mobilenumber) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/completedservicelist/`,
    params: {
      sp_mobilenumber: sp_mobilenumber || "",
    },
  });
  return response || {};
};

/**
 * Fetches the list of cancelled service orders for a service provider.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @returns {Promise<object>} The API response containing the list of appointments.
 */
export const getCancelledOrdersList = async (sp_mobilenumber) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/cancelledservicelist/`,
    params: {
      sp_mobilenumber: sp_mobilenumber || "",
    },
  });
  return response || {};
};