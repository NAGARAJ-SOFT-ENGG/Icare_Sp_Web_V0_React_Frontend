import {apiCall} from "@utils/api";
import { updateAppointmentStatusModel } from "@models";
import { dcAssignModel, dcReassignModel, assignAppointmentItemModel } from "@models";

const BASE_URL = "/spapistore";


/**
 * Fetches the list of services (appointments) for a service provider.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @returns {Promise<object>} - The API response containing appointments list.
 */
export const getServicesList = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/appointments/list`,
    params: {
      sp_id: sp_id || "",
    },
  });
  return response || {};
};


/**
 * Fetches DC Appointment Details
 * @param {string} sp_mobilenumber
 * @param {string} dc_appointment_id
 * @returns {Promise<object>}
 */
export const getDCAppointmentDetails = async (sp_mobilenumber, dc_appointment_id,) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/dcappointments/view/`,
    params: {
      sp_mobilenumber,
      dc_appointment_id,
    },
  });

  return response || {};
};




/**
 * Sends a PUT request to update appointment status.
 * @param {string} appointmentId - The appointment ID.
 * @param {string} newStatus - The new status to set.
 * @param {string} updatedBy - The user/SP ID performing the update.
 * @returns {Promise<object>} - API response.
 */
export const updateAppointmentStatus = async (appointmentId, newStatus, updatedBy) => {
  const payload = updateAppointmentStatusModel(appointmentId, newStatus, updatedBy);

  const response = await apiCall({
    method: "put",
    url: "/spapistore/appointmentstatus/",
    data: payload,
  });

  return response;
};


/**
 * Assign a DC appointment to an employee.
 * 
 * @param {Object} payload
 * @param {number} payload.dc_appointment_id
 * @param {string} payload.dc_employee_id
 * @param {string} payload.created_by
 * @param {string} [payload.remarks]
 * @returns {Promise<Object>}
 */
export const assignDcAppointment = async (payload) => {
  const data = dcAssignModel(payload);

  return await apiCall({
    method: "post",
    url: "/spapistore/dcappointments/assign/",
    data,
  });
};

/**
 * Reassign a DC appointment to a new employee.
 * 
 * @param {Object} payload
 * @param {string} payload.assignment_id
 * @param {string} payload.new_employee_id
 * @param {string} payload.updated_by
 * @param {string} [payload.remarks]
 * @returns {Promise<Object>}
 */
export const reassignDcAppointment = async (payload) => {
  const data = dcReassignModel(payload);

  return await apiCall({
    method: "put",
    url: "/spapistore/dcappointments/reassign/",
    data,
  });
};


/**
 * Fetches the list of services (appointments) for a service provider.
 * @param {string} sp_mobilenumber - The mobile number of the service provider.
 * @returns {Promise<object>} - The API response containing appointments list.
 */
export const getServiceEployeesList = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: `${BASE_URL}/groupedbyrole`,
    params: {
      sp_id: sp_id || "",
    },
  });
  return response || {};
};

/**
 * Assigns one or more specific appointment items to employees for either execution or processing.
 * This function now accepts an array of assignment payloads for bulk operations.
 *
 * @param {Array<Object>} assignmentsList - An array of formatted payloads from assignAppointmentItemModel.
 * Each object should conform to the structure:
 * { appointment_item_id, execution_by, processing_by, status, sp_id }
 * @returns {Promise<Object>} The API response.
 */
export const assignAppointmentItem = async (assignmentsList) => {
    console.log("Sending assignment payload (should be an array):", assignmentsList);
    return await apiCall({
        method: "put",
        url: "/spapistore/assignemployee",
        data: assignmentsList, // THIS MUST BE THE ARRAY DIRECTLY
    });
};


/**
 * Uploads a lab report file for a given appointment.
 *
 * @param {string} appointmentId The ID of the appointment.
 * @param {string} updatedBy The user or SP ID who is updating the report.
 * @param {File} file The file object to upload.
 * @returns {Promise<Object>} The API response.
 */
export const uploadLabReport = async (appointmentId, updatedBy, file) => {
  const formData = new FormData();

  // These must match what FastAPI expects via Form(...)
  formData.append("appointment_id", appointmentId);
  formData.append("updated_by", updatedBy);
  formData.append("files", file); // 'files' must match File(...) param name

  return await apiCall({
    method: "post",
    url: "/spapistore/upload/labreport",
    data: formData, // 🟢 This is the correct way for body
    headers: {
      "Content-Type": "multipart/form-data", // 🟢 Let the browser set boundary
    },
  });
};

/**
 * Downloads the lab report PDF for a given appointment.
 *
 * @param {string} appointmentId The ID of the appointment.
 * @returns {Promise<void>} A promise that resolves when the download is complete.
 */
export const downloadLabReport = async (appointmentId) => {
  try {
    const url = `/spapistore/download/labreport/${appointmentId}`;
    const response = await apiCall({
      method: "get",
      url: url,
      headers: {
        'Accept': 'application/json',
      },
    });

    const report = response?.reports?.[0];
    if (!report?.url) {
      throw new Error("No report URL found.");
    }

    // Option 1: Open the PDF in a new tab
    // window.open(report.url, '_blank');

    // Option 2: Download the file programmatically
    const link = document.createElement('a');
    link.href = report.url;
    link.download = report.file_name || `lab_report_${appointmentId}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    console.log("Report download triggered.");

  } catch (error) {
    console.error("Failed to download report:", error);
    throw new Error("Failed to download the report.");
  }
};
