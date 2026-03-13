export const dcAppointmentDetailsModel = (appointment = {}) => {
  const {
    appointment_id,
    appointment_date,
    reference_id,
    status,
    homecollection,
    address = "",
    items = [],
  } = appointment;

  const subscriber = appointment.subscriber ?? {};
  const familyMember = appointment.family_member ?? {};
  const doctor = appointment.doctor ?? {};

  const itemNames = items.map((item) => item.item_name).join(", ");
  const totalPrice = items.reduce(
    (sum, item) => sum + (item.final_price || item.rate || 0),
    0
  );

  const isImaging = items.some((item) => {
    const name = item.item_name?.toLowerCase();
    return name?.includes("ct") || name?.includes("mri") || item.item_type === "imaging";
  });

  const isFamily = !!familyMember?.familymember_id;

  const subscriberName = isFamily
    ? `${familyMember.name} (${familyMember.relation || "Relation"})`
    : `${subscriber.first_name || ""} ${subscriber.last_name || ""}`.trim();

  const displayDate = new Date(appointment_date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return {
    appointmentId: appointment_id || "N/A",
    referenceId: reference_id || "N/A",
    date: displayDate,
    status: status,
    type: homecollection ? "Home" : "Clinical",
    testCategory: isImaging ? "Imaging" : "Lab",

    subscriberName,
    mobile: isFamily ? familyMember.mobile_number : subscriber.mobile,

    doctorName: `${doctor.first_name || ""} ${doctor.last_name || ""}`.trim() || "N/A",
    doctorMobile: doctor.doctor_mobile_number || "N/A",

    service: itemNames,
    price: `₹${totalPrice.toFixed(2)}`,

    address: address || "Not Provided",
  };
};

/**
 * Maps raw inputs to the API payload for updating appointment status.
 *
 * @param {string} appointmentId - The appointment ID to update.
 * @param {string} newStatus - The new status to apply.
 * @param {string} updatedBy - The ID of the SP or user performing the update.
 * @returns {object} - The formatted payload for the API.
 */
export const updateAppointmentStatusModel = (appointmentId, newStatus, updatedBy) => {
  return {
    dc_appointment_id: appointmentId,
    new_status: newStatus,
    updated_by: updatedBy,
  };
};

// models/dcAssignModel.js

/**
 * Formats data for assigning a DC appointment to an employee.
 * 
 * @param {Object} params
 * @param {string|number} params.dc_appointment_id - Appointment ID
 * @param {string} params.dc_employee_id - Employee ID to assign
 * @param {string} params.created_by - ID or mobile of the person assigning
 * @param {string} [params.remarks=""] - Optional remarks
 */
export const dcAssignModel = ({
  dc_appointment_id,
  dc_employee_id,
  created_by,
  remarks = "",
}) => ({
  dc_appointment_id,
  dc_employee_id,
  created_by,
  remarks,
});



/**
 * Formats data for reassigning a DC appointment to another employee.
 * 
 * @param {Object} params
 * @param {string} params.assignment_id - Existing assignment ID
 * @param {string} params.new_employee_id - New employee ID
 * @param {string} params.updated_by - ID or mobile of the person updating
 * @param {string} [params.remarks=""] - Optional remarks
 */
export const dcReassignModel = ({
  assignment_id,
  new_employee_id,
  updated_by,
  remarks = "",
}) => ({
  assignment_id,
  new_employee_id,
  updated_by,
  remarks,
});

// @models/assignAppointmentItemModel.js
/**
 * Formats data for assigning an appointment item to an employee.
 * Always includes both 'execution_by' and 'processing_by'.
 *
 * @param {Object} params
 * @param {string} params.appointmentItemId - The ID of the specific appointment item.
 * @param {string | null} params.executionBy - The ID of the employee assigned for execution (collection), or null if unassigned.
 * @param {string | null} params.processingBy - The ID of the employee assigned for processing, or null if unassigned.
 * @param {string} params.status - The status to set for the item (e.g., "assigned").
 * @param {string} params.spId - The Service Provider ID.
 * @returns {Object} The formatted payload for the API.
 */
export const assignAppointmentItemModel = ({
    appointmentItemId,
    executionBy,
    processingBy,
    status,
    spId,
}) => {
    return {
        appointment_item_id: appointmentItemId,
        execution_by: executionBy, // Will be null if unassigned
        processing_by: processingBy, // Will be null if unassigned
        status: status,
        sp_id: spId,
    };
};