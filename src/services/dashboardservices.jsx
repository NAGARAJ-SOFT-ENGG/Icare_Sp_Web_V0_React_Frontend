import { apiCall } from "@utils";

/**
 * Fetches summary data for the current service provider's team (Nursing/Therapy).
 * @param {string} spMobileNumber - Mobile number of the logged-in service provider.
 * @returns {Promise<object>} A promise that resolves to summary data.
 */
export const getNTSPTempSummary = async (spMobileNumber) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/sp-team-summary",
    params: {
      sp_mobilenumber: spMobileNumber,
    },
  });

  return response || {};
};

/**
 * Fetches today's schedule summary for the Nursing/Therapy service provider.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<object>} A promise that resolves with the schedule summary object.
 */
export const getNTTodaySchedule = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/today",
    params: { sp_id: sp_id },
  });

  return {
    totalAppointments: response.total_appointments,
    yetToStart: response.yet_to_start,
    ongoing: response.ongoing,
    completed: response.completed,
    appointments: response.appointments || [],
  };
};

/**
 * Fetches patient growth statistics for the Nursing/Therapy service provider.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<object>} A promise with growth metrics.
*/
export const getNTPatientGrowth = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/growth",
    params: { sp_id: sp_id },
  });

  return {
    totalAll: response.total_all,
    totalWeek: response.total_week,
    upcoming: response.upcoming,
    new: response.new,
    appointments: response.appointments || [],
  };
};

/**
 * Fetches service type usage percentages for the Nursing/Therapy service provider.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<Array>} A promise with list of service types and percentages.
*/
export const getNTServiceTypePercentage = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/servicetypepercentage",
    params: { sp_id: sp_id },
  });

  return response || {};
};

/**
 * Fetches provider shift status summary for the Nursing/Therapy service provider.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<object>} A promise with availability data.
*/
export const getNTProviderAvailability = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/employee/shiftstatus",
    params: { sp_id: sp_id },
  });

  return {
    available: response.summary?.available_count || 0,
    inSession: response.summary?.in_session_count || 0,
    upcoming: response.summary?.upcoming_count || 0,
  };
};

/**
 * Fetches attendance records for the Nursing/Therapy service provider.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<Array>} A promise with list of attendance records.
 */
export const getNTAttendanceRecords = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/attendance",
    params: { sp_id: sp_id },
  });

  return response.records || [];
};


/**
 * Fetches today's appointment status for a Diagnostics Center.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<object>} A promise that resolves with appointment status counts.
 */
export const getDcTodayAppointmentStatus = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/dc/todayapponitmentstatus",
    params: { sp_id: sp_id },
  });

  return response?.status_counts || {};
};

/**
 * Fetches subscriber statistics for a Diagnostics Center.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<object>} A promise that resolves with subscriber statistics.
 */
export const getDcSubscriberStats = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/dc/subcsriberstat",
    params: { sp_id: sp_id },
  });

  return {
    totalAppointments: response?.total_appointments || 0,
    newSubscribersThisWeek: response?.new_subscribers_this_week || 0,
    totalActiveSubscribers: response?.total_active_subscribers || 0,
    upcomingAppointmentSubscribers: response?.upcoming_appointment_subscribers || 0,
  };
};

/**
 * Fetches appointment item utilization percentages for a Diagnostics Center.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<object>} A promise that resolves with utilization data.
 */
export const getDcAppointmentItemUtilization = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/dc/appointmentitemutilization",
    params: { sp_id: sp_id },
  });

  return response?.data || { item_type: {}, test_type: {} };
};

/**
 * Fetches employee availability for a Diagnostics Center.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<object>} A promise that resolves with employee availability data.
 */
export const getDcEmployeeAvailability = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/dc/employee_availability",
    params: { sp_id: sp_id },
  });

  return {
    summary: response?.summary || { available: 0, in_session: 0, upcoming: 0 },
    available: response?.available || [],
    inSession: response?.in_session || [],
    upcoming: response?.upcoming || [],
  };
};

/**
 * Fetches employee appointment summaries for a Diagnostics Center.
 * @param {string} sp_id - The service provider's ID.
 * @returns {Promise<Array>} A promise that resolves with a list of employee appointment summaries.
 */
export const getDcEmployeeAppointments = async (sp_id) => {
  const response = await apiCall({
    method: "get",
    url: "/spapistore/dc/employeeappointments",
    params: { sp_id: sp_id },
  });

  return response?.data || [];
};