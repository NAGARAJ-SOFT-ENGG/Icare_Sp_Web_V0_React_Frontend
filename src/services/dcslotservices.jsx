import { apiCall } from "@utils";
import { slotModel } from "@models";

/**
 * Fetches available slots for the service provider.
 * @param {string} spId - The service provider ID.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of formatted slot objects.
 */
export const getDcSlots = async (spId) => {
  console.log("[Service] Fetching slots for:", spId);

  const response = await apiCall({
    method: "get",
    url: "/spapistore/list",
    params: {
      sp_id: spId,
    },
  });

  console.log("[Service] Raw response:", response);

  const slotsArray = Array.isArray(response?.slots) ? response.slots : [];

  console.log("[Service] Parsed slot array:", slotsArray);

  const mapped = slotsArray.map(slotModel);

  console.log("[Service] Mapped slot models:", mapped);

  return mapped;
};




/**
 * Create a new DC slot.
 * @param {object} slotData - { sp_id, slot_date, start_time, end_time, max_bookings }
 */
export const createDcSlot = async (slotData) => {
  return await apiCall({
    method: "post",
    url: "/spapistore/dc/createslots",
    data: slotData,
  });
};


/**
 * Updates a slot for the service provider.
 * @param {object} payload - Data from model.
 * @returns {Promise<object>}
 */
export const updateDcSlot = async (payload) => {
  return apiCall({
    method: "put",
    url: "/spapistore/dc/updateslot",
    data: payload,
  });
};
