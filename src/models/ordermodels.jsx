import { format, parseISO } from "date-fns";

// Helper to format date strings safely
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  try {
    // Handles 'YYYY-MM-DD' format from the API
    return format(parseISO(dateString), "dd, MMM yyyy");
  } catch (e) {
    return dateString; // Return original string if parsing fails
  }
};

export const orderDetailsModel = (apiOrder) => {
  if (!apiOrder) return {};

  const {
    subscriber_name,
    subscriber_mobile,
    address,
    sp_employee_name,
    sp_employee_mobilenumber,
    service_package,
    vitals_request,
    medications,
    food_logs,
  } = apiOrder;

  const {
    service_type_name = "N/A",
    service_subtype_name = "N/A",
    visittype = "N/A",
    session = {},
    pricing = {},
  } = service_package || {};

  const {
    session_time = "N/A",
    session_frequency = "N/A",
    start_date,
    end_date,
    start_time,
  } = session;

  const { rate = 0, discount = 0 } = pricing;
  const finalPrice = rate - (rate * discount) / 100;

  return {
    "Subscriber Name": subscriber_name || "N/A",
    "Subscriber Mobile": subscriber_mobile,
    "Address": address || "N/A",
    "Assigned To": sp_employee_name,
    "Employee Mobile": sp_employee_mobilenumber,
    "Service": service_type_name,
    "Sub-Type": service_subtype_name,
    "Type": visittype,
    "Package": `${session_time} Hours | ${session_frequency}`,
    "Start Date": formatDate(start_date),
    "End Date": formatDate(end_date),
    "Timing": start_time || "N/A",
    "Price": `₹ ${rate.toFixed(2)}`,
    "Discount": `${discount}%`,
    "Total": `₹ ${finalPrice.toFixed(2)}`,

    // New Monitoring flags
    monitoring: {
      vitals: !!vitals_request,
      medication: Array.isArray(medications) && medications.length > 0,
      food: Array.isArray(food_logs) && food_logs.length > 0,
    },
  };
};


/**
 * Creates the payload for the updateServiceAcceptance API call.
 * @param {object} order - The full order object.
 * @param {string} status - The new status, e.g., "Accepted" or "Declined".
 * @param {object} [options={}] - Optional parameters.
 * @param {string} [options.employeeId=""] - The ID of the employee being assigned.
 * @param {string} [options.remarks=""] - Any remarks for the status update.
 * @returns {object} The formatted payload for the API.
 */
export const updateServiceAcceptanceModel = (order, status, options = {}) => {
//   console.log("Test for Order Declining: ", order);
//   console.log("service_package: ", order.service_package);
// console.log("sp_id from package: ", order.service_package?.sp_id);
// console.log("sp_id fallback: ", order.sp_id);

console.log("Status Bankai And Sankai: ", status);

  
  const { employeeId = "", remarks = "" } = options;

  const spId = order.service_package?.sp_id || order.sp_id || "";

  return {
    sp_appointment_id: order.sp_appointment_id,
    sp_id: spId,
    sp_employee_id: employeeId,
    status,
    remarks,
  };
};


/**
 * Creates the payload for the reassignService API call.
 * @param {object} order - The full order object.
 * @param {string} newEmployeeId - The ID of the new employee to be assigned.
 * @param {string} [remarks] - Optional remarks for the reassignment.
 * @returns {object} The formatted payload for the API.
 */
export const reassignServiceModel = (order,sp_id,  newEmployeeId, remarks) => {
  return {
    sp_appointment_id: order.sp_appointment_id,
    sp_id:sp_id,
    previous_employee_id: order.sp_employee_id,
    sp_employee_id: newEmployeeId,
    remarks: remarks || "Reassigned by service provider",
  };
};