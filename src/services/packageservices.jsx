import { apiCall } from "@utils";

const BASE_URL = "/spapistore";

/**
 * Fetches the list of packages from the API.
 * @param {object} params - Optional query parameters (e.g., filters).
 * @returns {Promise<Array<object>>} A promise that resolves to an array of package objects.
 */
export const getPackageList = async (sp_mobile_number) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/sppackagelist/",
    params:{
      sp_mobilenumber: sp_mobile_number || "",
    }
  });
  // Safely access the packages array or return an empty array if it doesn't exist.
  return response|| [];
};

/**
 * Fetches detailed package information.
 * @param {string} sp_mobilenumber - Service provider's mobile number.
 * @param {string} service_package_id - ID of the service package.
 * @returns {Promise<object>} The API response containing package details.
 */
export const getPackageDetails = async (sp_mobilenumber, service_package_id) => {
  const response = await  apiCall({
    method: "get",
    url: "/spapistore/sppackageview/",
    params: {
      sp_mobilenumber,
      service_package_id,
    },
  });
  return response || {}
};


/**
 * Creates one or more service packages.
 * The model is now expected to be called within the component to create the payload.
 * @param {Array<object>} payload - The array of package objects to be created.
 * @returns {Promise<object>} The API response.
 */
export const createPackage = async (payload) => {
  return await apiCall({
    method: "post",
    url: `${BASE_URL}/sppackagecreate/`,
    data: payload,
  });
};

/**
 * Fetches available session durations and frequencies for package configuration.
 * @returns {Promise<{ session_times: string[], session_frequencies: string[] }>}
 */
export const getPackageConfigOptions = async () => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/sppackageconfiglist/",
  });
  return response;
};

/**
 * Calls the API to update service packages.
 * Expects an array of package objects.
 * @param {Array<object>} payload - Array with package update objects.
 * @returns {Promise<object>} API response
 */
export const updatePackage = async (payload) => {
  return await apiCall({
    method: "put",
    url: `${BASE_URL}/sppackageupdate/`,
    data: payload,
  });
};