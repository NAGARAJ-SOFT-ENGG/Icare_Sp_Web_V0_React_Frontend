/**
 * Builds the signup payload to match API expectations.
 * @param {object} formData
 * @returns {object}
 */

export const buildSignupPayload = (formData, categories, fcmToken) => {
  // Normalize selected values to string IDs
  const selectedIds = formData.serviceType
    .map(item => typeof item === "string" ? item : item?.value)
    .filter(Boolean);

  // Get corresponding category names
  const selectedNames = categories
    .filter(cat => selectedIds.includes(cat.service_category_id))
    .map(cat => cat.service_category_name);

  return {
    agency: formData.businessName,
    sp_mobilenumber: formData.phone,
    sp_address: `${formData.shopNumber}, ${formData.streetName}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
    service_category: selectedNames, // 👈 This is now an array of names, not IDs
    token: fcmToken || "",
  };
};



/**
 * Builds the payload for Sign In API.
 * @param {object} data - { mobile, mpin }
 * @returns {object}
 */
export const buildSignInPayload = (data) => ({
  mobile: data.mobile,
  mpin: data.mpin,
  device_id: "", // This can be a unique device identifier if needed
  token: data.fcmToken || "",
  channel: "Web"
});


export const buildSetProfilePayload = (formData) => {
  return {
    sp_mobilenumber: formData.phone?.trim() || "",
    pan_number: formData.panNumber?.trim() || "",
    aadhar_number: formData.aadhaarNumber?.trim() || "",
    gst_number: formData.gstNumber?.trim() || "",
    latitude: formData.latitude || 0,
    longitude: formData.longitude || 0,
    geolocation: `${formData.latitude || 0},${formData.longitude || 0}`,
    sp_address: [
      formData.shopNumber,
      formData.streetName,
      formData.city,
      formData.state,
      formData.pincode,
    ]
      .map(part => part?.trim() || "")
      .filter(Boolean)
      .join(", "),
  };
};


/**
 * Builds the payload for setting MPIN.
 * @param {object} data - { mobile, mpin }
 * @returns {object}
 */
export const buildSetMPINPayload = (data) => ({
  mobile: data.mobile,
  mpin: data.mpin,
});
