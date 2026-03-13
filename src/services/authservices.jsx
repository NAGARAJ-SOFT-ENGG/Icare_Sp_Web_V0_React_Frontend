import {apiCall} from "@utils"
import { buildSignInPayload, buildSetProfilePayload , buildSetMPINPayload } from "@models";

const API_BASE = '/spapistore'

/**
 * Registers a service provider via the signup API
 * 
 * @param {object} payload - Signup request payload
 * @returns {Promise} API response
 */
export const signUp = async(payload) => {
  const response = await apiCall({
    method:'post',
    url:`${API_BASE}/spwebsignup`,
    data:payload,
  })
  return response;
}

/**
 * Authenticates user by sending mobile and mpin to the API.
 * @param {object} formData - { mobile, mpin }
 * @returns {Promise<object>} - API response
 */
export const signIn = async (formData) => {
  const payload = await buildSignInPayload(formData);

  const response = await apiCall({
    method: "post",
    url: "/spapistore/splogin/",
    data: payload,
  });

  return response;
};

export const setServiceProfile = async (payload) => {
  const response = await apiCall({
    method: "post",
    url: "/spapistore/spsetprofile/",
    data: payload,
  });
  return response;
};

/**
 * Fetch service provider profile by mobile number.
 * @param {string | number} spMobileNumber
 * @returns {Promise<Object>} Profile data
 */
export const getServiceProviderProfile = async (spMobileNumber) => {
  if (!spMobileNumber) throw new Error("Mobile number is required");
  const response = await apiCall({
    method: "get",
    url: `/spapistore/spprofileview/${spMobileNumber}/`,
  });
  return response;
};



/**
 * Sets MPIN for a user.
 * @param {object} formData - { mobile, mpin }
 * @returns {Promise<object>} - API response
 */
export const setMPIN = async (formData) => {
  const payload = buildSetMPINPayload(formData);

  const response = await apiCall({
    method: "post",
    url: "/spapistore/spmpin/",
    data: payload,
  });

  return response;
};
