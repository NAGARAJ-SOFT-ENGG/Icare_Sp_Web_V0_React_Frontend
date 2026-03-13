import React, { useState, useEffect } from "react";
import { AppointmentDetailPopup, DropdownSelect, ButtonDark } from "@components";
import {
  updateAppointmentStatus,
  getServiceEployeesList,
  assignAppointmentItem,
  uploadLabReport,
  downloadLabReport,
} from "@services";
import { assignAppointmentItemModel } from "@models";
import { toast } from "react-toastify";

export const DCAppointmentDetails = ({
  isOpen,
  onClose,
  appointment,
  onAssign,
  spId,
}) => {
  const [loading, setLoading] = useState(false);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [allGroupedEmployees, setAllGroupedEmployees] = useState({});
  const [itemAssignments, setItemAssignments] = useState({});
  const [reportFile, setReportFile] = useState(null);
  const [isReportUploaded, setIsReportUploaded] = useState(false);
  const [hasUploaded, setHasUploaded] = useState(false);

  useEffect(() => {
    if (appointment?.items) {
      const initialAssignments = {};
      appointment.items.forEach(item => {
        initialAssignments[item?.appointment_item_id] = {
          execution: item?.execution_by || "",
          processing: item?.processing_by || "",
        };
      });
      setItemAssignments(initialAssignments);
    }
  }, [appointment]);

  useEffect(() => {
    const fetchEmployees = async () => {
      if (!isOpen || !spId) {
        setEmployeesLoading(false);
        return;
      }

      try {
        setEmployeesLoading(true);
        const response = await getServiceEployeesList(spId);
        setAllGroupedEmployees(response?.employees || {});
      } catch (error) {
        console.error("Failed to fetch employees:", error);
        toast.error("Could not load employee list.");
        setAllGroupedEmployees({});
      } finally {
        setEmployeesLoading(false);
      }
    };

    fetchEmployees();
  }, [isOpen, spId]);

  if (!isOpen || !appointment) {
    return null;
  }

  const {
    appointment_id = "",
    appointment_date = "",
    reference_id = "",
    status = "",
    homecollection = false,
    subscriber = {},
    family_member = {},
    doctor = {},
    address = {},
    items = [],
  } = appointment ?? {};

  const name = `${family_member?.first_name ?? subscriber?.first_name ?? ""} ${family_member?.last_name ?? subscriber?.last_name ?? ""}`.trim() || "Unnamed";
  const mobile = subscriber?.mobile || "N/A";
  const doctorName = `${doctor?.first_name ?? ""} ${doctor?.last_name ?? ""}`.trim() || "N/A";

  const displayDate = appointment_date
    ? new Date(appointment_date).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
    : "N/A";

  const toTitleCase = (str) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : "";

  const itemType = [...new Set(items.map(item => item?.test_types || ""))]
    .map(toTitleCase)
    .join(", ");

  const fullAddress = [
    address?.address,
    address?.landmark,
    address?.city ? `${address.city} - ${address?.pincode ?? ""}` : null,
  ]
    .filter(Boolean)
    .join(", ") || "N/A";

  const totalPrice = (items ?? []).reduce(
    (sum, item) => sum + (item?.final_price ?? item?.rate ?? 0),
    0
  );

  const groupedData = {
    Appointment: [
      { label: "Appointment Date", value: displayDate },
      { label: "Type", value: itemType },
      { label: "Home Collection", value: homecollection ? "Yes" : "No" },

    ],
    Subscriber: [
      { label: "Name", value: name },
      { label: "Mobile", value: mobile },
      { label: "Address", value: fullAddress },
    ],
    Doctor: [{ label: "Name", value: doctorName }],
  };

  const handleStatusChange = async (newStatus) => {
    try {
      setLoading(true);
      await updateAppointmentStatus(appointment_id, newStatus, spId);
      toast.success(`Status updated to "${newStatus}"`);
      onClose();
      onAssign();
    } catch (err) {
      toast.error("Failed to update status");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleItemAssignmentChange = (itemId, fieldName, employeeId) => {
    setItemAssignments(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [fieldName]: employeeId,
      },
    }));
  };

  const handleBulkAssign = async () => {
    const assignmentsPayload = [];

    (items ?? []).forEach(item => {
      const itemId = item?.appointment_item_id;
      const currentItemAssignment = itemAssignments[itemId] || {};

      const originalExecution = item?.execution_by || "";
      const originalProcessing = item?.processing_by || "";

      const newExecution = currentItemAssignment.execution || "";
      const newProcessing = currentItemAssignment.processing || "";

      if (newExecution !== originalExecution || newProcessing !== originalProcessing) {
        const itemStatus = (newExecution || newProcessing) ? "assigned" : "listed";

        assignmentsPayload.push(assignAppointmentItemModel({
          appointmentItemId: itemId,
          executionBy: newExecution || null,
          processingBy: newProcessing || null,
          status: itemStatus,
          spId: spId,
        }));
      }
    });

    if (assignmentsPayload.length === 0) {
      toast.info("No changes in assignments to save.");
      return;
    }

    try {
      setLoading(true);
      await assignAppointmentItem(assignmentsPayload);
      toast.success("Assignments updated successfully!");
      onClose();
      onAssign();
    } catch (error) {
      console.error("Failed to update assignments:", error);
      toast.error("Failed to save assignments.");
    } finally {
      setLoading(false);
    }
  };

  const handleReportFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setReportFile(file);
      setHasUploaded(false); // <-- Reshow upload button
      toast.info(`Selected file: ${file.name}`);
    } else {
      setReportFile(null);
    }
  };


  const handleReportUpload = async () => {
    if (!reportFile) {
      toast.error("Please select a file to upload.");
      return;
    }

    try {
      setLoading(true);
      await uploadLabReport(appointment_id, spId, reportFile);
      setIsReportUploaded(true);
      setHasUploaded(true); // <-- Hide upload button
      toast.success("Report uploaded successfully!");
    } catch (error) {
      console.error("Failed to upload report:", error);
      toast.error("Failed to upload report. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const handleDownloadReport = async () => {
    try {
      setLoading(true);
      await downloadLabReport(appointment_id);
      toast.success("Report download started.");
    } catch (error) {
      console.error("Failed to download report:", error);
      toast.error("Failed to download the report.");
    } finally {
      setLoading(false);
    }
  };

  const renderFooter = () => {
    const lowerCaseStatus = (status ?? "").toLowerCase();

    return (
      <div className="flex flex-col gap-4 mt-6">
        {(lowerCaseStatus === 'listed') && (
          <div className="flex justify-center gap-4">
            <ButtonDark
              onClick={handleBulkAssign}
              disabled={loading || employeesLoading}
              className={`min-w-[180px] py-2 px-4 rounded-md transition ${(loading || employeesLoading) ? "opacity-50 cursor-not-allowed bg-gray-400" : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
            >
              {loading ? "Assigning..." : "Assign"}
            </ButtonDark>
          </div>
        )}
        {(lowerCaseStatus === 'assigned') && (
          <div className="flex justify-center gap-4">
            <ButtonDark
              onClick={handleBulkAssign}
              disabled={loading || employeesLoading}
              className={`min-w-[180px] py-2 px-4 rounded-md transition ${(loading || employeesLoading) ? "opacity-50 cursor-not-allowed bg-gray-400" : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
            >
              {loading ? "Reassigning..." : "Reassign"}
            </ButtonDark>
          </div>
        )}
        {lowerCaseStatus === 'ongoing' && (
          <div className="flex flex-col gap-4 mt-4 w-full">
            <div className="flex justify-between items-center flex-wrap gap-4 w-full">
              {/* Upload Report Section (Left Side) */}
              <div className="flex flex-col items-start gap-2">
                {/* Show selected file name */}
                {reportFile && (
                  <span className="text-sm text-gray-700 font-medium truncate max-w-xs">
                    Selected File: {reportFile.name}
                  </span>
                )}

                <div className="flex items-center gap-3">
                  {/* Select or Upload Button */}
                  <label className="flex items-center justify-center min-w-[120px] py-2 px-4 rounded-md transition text-white bg-primary hover:bg-cta cursor-pointer">
                    {"Select Report"}
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleReportFileChange}
                      accept=".pdf"
                      disabled={loading}
                    />
                  </label>

                  {/* Confirm Upload Button (only shown if file is selected) */}
                  {reportFile && !hasUploaded && (
                    <ButtonDark
                      onClick={handleReportUpload}
                      disabled={loading}
                      className={`py-2 px-4 rounded-md text-sm transition ${loading
                          ? "opacity-50 cursor-not-allowed bg-gray-400"
                          : "bg-green-600 text-white hover:bg-green-700"
                        }`}
                    >
                      {loading ? "Uploading..." : "Confirm Upload"}
                    </ButtonDark>
                  )}

                </div>
              </div>

              {/* Mark Completed Section (Right Side) */}
              <div className="ml-auto">
                <ButtonDark
                  onClick={() => handleStatusChange("completed")}
                  disabled={loading || !isReportUploaded}
                  className={`min-w-[150px] py-2 px-4 rounded-md transition ${loading || !isReportUploaded
                      ? "opacity-50 cursor-not-allowed bg-gray-400"
                      : "bg-primary text-white hover:bg-primary-dark"
                    }`}
                >
                  {loading ? "Please wait..." : "Mark Completed"}
                </ButtonDark>
              </div>
            </div>
          </div>
        )}

        {lowerCaseStatus === 'completed' && (
          <div className="flex justify-center gap-4 mt-4">
            <ButtonDark
              onClick={handleDownloadReport}
              disabled={loading}
              className="px-2 py-2"
            // className={`min-w-[150px] py-2 px-4 rounded-md transition ${
            //   loading ? "opacity-50 cursor-not-allowed bg-gray-400" : "bg-green-600 text-white hover:bg-green-700"
            // }`}
            >
              {loading ? "Please wait..." : "Download Report"}
            </ButtonDark>
          </div>
        )}
      </div>
    );
  };

  const renderItemsTable = () => {
    if (!items?.length) return null;

    const isDropdownsEditable = (status ?? "").toLowerCase() === 'listed' || (status ?? "").toLowerCase() === 'assigned';

    return (
      <div className="mt-6">
        <h4 className="font-heading mb-2 text-center">Items</h4>
        <div className="overflow-x-auto overflow-y-auto max-h-96 rounded-md border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left sticky top-0 z-10">
              <tr>
                <th className="p-3 border-b font-heading border-gray-200">#</th>
                <th className="p-3 border-b font-heading border-gray-200">Item Name</th>
                <th className="p-3 border-b font-heading border-gray-200">Test Type</th>
                <th className="p-3 border-b font-heading border-gray-200">Rate</th>
                <th className="p-3 border-b font-heading border-gray-200">Discount</th>
                <th className="p-3 border-b font-heading border-gray-200">Price</th>
                <th className="p-3 border-b font-heading border-gray-200 text-center">Execution (Collection)</th>
                <th className="p-3 border-b font-heading border-gray-200 text-center">Processing</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => {
                const itemId = item?.appointment_item_id ?? index;
                const currentExecutionEmployeeId = itemAssignments[itemId]?.execution ?? "";
                const currentProcessingEmployeeId = itemAssignments[itemId]?.processing ?? "";

                const itemServiceType = (item?.item_type || "").toLowerCase().includes("imaging")
                  ? "imaging"
                  : "lab";

                const collectionOptions = [
                  { value: "", label: "Not Assigned" },
                  ...(allGroupedEmployees[itemServiceType]?.collection || [])
                    .map(emp => ({
                      value: emp?.dc_employee_id,
                      label: emp?.employee_name,
                    })),
                ];

                const processingOptions = [
                  { value: "", label: "Not Assigned" },
                  ...(allGroupedEmployees[itemServiceType]?.processing || [])
                    .map(emp => ({
                      value: emp?.dc_employee_id,
                      label: emp?.employee_name,
                    })),
                ];

                return (
                  <tr key={`item-${itemId}`} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="p-3">{index + 1}</td>
                    <td className="p-3">{item?.item_name || item?.item_id || "Unnamed"}</td>
                    <td className="p-3 capitalize">{item?.item_type || "N/A"}</td>
                    <td className="p-3">₹{item?.rate ?? 0}</td>
                    <td className="p-3">{item?.discount_percent ?? 0}%</td>
                    <td className="p-3">₹{(item?.final_price ?? item?.rate ?? 0).toFixed(2)}</td>

                   <td className="p-3 text-center min-w-[150px]">
  {employeesLoading ? (
    <span className="text-gray-500 text-sm">Loading...</span>
  ) : isDropdownsEditable ? (
    <DropdownSelect
      name="execution"
      options={collectionOptions}
      value={currentExecutionEmployeeId}
      onChange={(name, value) =>
        handleItemAssignmentChange(itemId, name, value)
      }
      disabled={loading}
    />
  ) : (
    <span className="text-gray-800 text-sm flex items-center gap-1 justify-center">
      {(item?.item_status === 'collected' || item?.item_status === 'processed') && (
        <span className="text-green-600">✔️</span>
      )}
      {
        collectionOptions.find(opt => opt.value === currentExecutionEmployeeId)?.label
        || "Not Assigned"
      }
    </span>
  )}
</td>


                    <td className="p-3 text-center min-w-[150px]">
  {employeesLoading ? (
    <span className="text-gray-500 text-sm">Loading...</span>
  ) : isDropdownsEditable ? (
    <DropdownSelect
      name="processing"
      options={processingOptions}
      value={currentProcessingEmployeeId}
      onChange={(name, value) =>
        handleItemAssignmentChange(itemId, name, value)
      }
      disabled={loading}
    />
  ) : (
    <span className="text-gray-800 text-sm flex items-center gap-1 justify-center">
      {item?.item_status === 'processed' && (
        <span className="text-green-600">✔️</span>
      )}
      {
        processingOptions.find(opt => opt.value === currentProcessingEmployeeId)?.label
        || "Not Assigned"
      }
    </span>
  )}
</td>

                  </tr>
                );
              })}

              <tr className="bg-gray-50 font-semibold">
                <td colSpan="3" className="p-3 font-heading text-right">Total</td>
                <td colSpan="2" className="p-3"></td>
                <td className="p-3">₹{(totalPrice ?? 0).toFixed(2)}</td>
                <td colSpan="2" />
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <AppointmentDetailPopup
      title="Appointment Details"
      data={appointment}
      groupedData={groupedData}
      order={appointment}
      isOpen={isOpen}
      onClose={onClose}
      status={status}
      customFooter={
        <>
          {renderItemsTable()}
          {renderFooter()}
        </>
      }
    />
  );
};
