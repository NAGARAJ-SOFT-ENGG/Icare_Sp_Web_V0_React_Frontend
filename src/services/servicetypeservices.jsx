import { apiCall } from "@utils";

const API_BASE = '/spapistore'

/**
 * Fetches the list of service categories from the API.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of category objects.
 */
export const getServiceCategories = async () => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/categorylist/",
  });

  // Safely access the categories array or return an empty array if it doesn't exist.
  return response?.categories || [];
};

/**
 * Fetches the list of service types and subtypes for a given category.
 * @param {string} categoryName - The name of the service category.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of service type objects.
 */
export const getServiceTypesByCategory = async (categoryName) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/servicetypelist/",
    params: { user_category_name: categoryName },
  });
  return response?.services || [];
};

/**
 * Fetches package configuration options including services.
 * @param {string} sp_mobile_number - Service provider mobile number.
 * @returns {Promise<{ session_times: string[], session_frequencies: string[], services: any[] }>}
 */
export const getServiceTypesBySp = async (sp_mobile_number) => {
  const response = await apiCall({
    method: "get",
    url: `${API_BASE}/servicetypeforsp`,
    params: {
      sp_mobilenumber: sp_mobile_number || "",
    },
  });

  return response || {};
};