import React, { useEffect, useState, useContext } from "react";
import { EmployeeListPopup } from "@components";
import {
  getDcEmployees,
  assignDcAppointment,
  reassignDcAppointment,
} from "@services";
import { SignInContext } from "@context";

export const AssignEmployeeContainer = ({
  isOpen,
  onClose,
  appointment,
  onSuccess,
}) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const { signInData } = useContext(SignInContext);

  const spMobile = signInData?.sp?.mobile;
  const spId = signInData?.sp?.sp_id;

  console.log("signInData", signInData);
  

  // Fix here: use appointment_id instead of dc_appointment_id
  const appointmentId = appointment?.appointment_id || null;
  const assignmentId = appointment?.dc_assignment_id || null;
  const currentEmployeeId = appointment?.dc_employee_id || null;

  console.log("appointment", appointment);

  useEffect(() => {
    const fetchEmployees = async () => {
      if (!isOpen || !spMobile) return;

      try {
        const data = await getDcEmployees(spMobile);
        setEmployees(data);
      } catch (err) {
        console.error("Failed to fetch employees:", err);
        setEmployees([]);
      }
    };

    fetchEmployees();
  }, [isOpen, spMobile]);

  const handleAssign = async (selectedEmployeeId) => {
    if (!selectedEmployeeId || !appointmentId) {
      console.warn("Missing appointment ID or employee selection.");
      return;
    }

    setLoading(true);
    try {
      if (currentEmployeeId) {
        // Reassignment
        await reassignDcAppointment({
          assignment_id: assignmentId,
          new_employee_id: selectedEmployeeId,
          updated_by: spId,
          remarks: "Reassigned from DC UI",
        });
      } else {
        // Initial assignment
        await assignDcAppointment({
          dc_appointment_id: appointmentId,
          dc_employee_id: selectedEmployeeId,
          created_by: spId,
          remarks: "Assigned from DC UI",
        });
      }

      onSuccess?.(); // Refresh or notify parent
      onClose(); // Close popup
    } catch (err) {
      console.error("Failed to assign/reassign appointment", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <EmployeeListPopup
      isOpen={isOpen}
      onClose={onClose}
      title={currentEmployeeId ? "Reassign Employee" : "Assign Employee"}
      confirmText={currentEmployeeId ? "Reassign" : "Assign"}
      currentEmployeeId={currentEmployeeId}
      employees={employees}
      onAssign={handleAssign}
      loading={loading}
      spId={spId}
    />
  );
};
