import { apiCall } from "@utils";

const BASE_URL = "/spapistore";



/**
 * Fetches the list of packages from the API.
 * @param {object} params - Optional query parameters (e.g., filters).
 * @returns {Promise<Array<object>>} A promise that resolves to an array of package objects.
 */
export const getDcPackageList = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/dccataloglistbycenter/",
    params:{
      center_id: sp_id || "",
    }
  });
  // Safely access the packages array or return an empty array if it doesn't exist.
  return response|| [];
};


/**
 * Fetch DC catalog (tests & panels) for a given service type (Lab/Imaging).
 * @param {string} sp_id - Service provider ID
 * @param {string} type - 'Lab' or 'Imaging'
 * @returns {Promise<{ tests: Array, panels: Array }>}
 */
export const getDcCatalogList = async (sp_id, type) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/dccataloglist/unconfigured`,
    params: {
      sp_id,
      type,
    },
  });

  return response || { tests: [], panels: [] };
};

/**
 * Adds or updates a DC catalog item.
 * Each call stores one item to the database.
 * @param {object} payload - item payload
 * @returns {Promise<object>}
 */
export const addDcCatalogItem = async (payload) => {
  const response = await apiCall({
    method: "post",
    url: `${BASE_URL}/dccatalogmanage/`,
    data: payload,
  });

  return response;
};

export const getDcCatalogView = async ({ center_id, test_id, panel_id }) => {
  const params = { center_id };

  if (test_id) params.test_id = test_id;
  else if (panel_id) params.panel_id = panel_id;

  const res = await apiCall({
    method: "get",
    url: "/spapistore/dccatalogview/",
    params,
  });

  return res || {};
};