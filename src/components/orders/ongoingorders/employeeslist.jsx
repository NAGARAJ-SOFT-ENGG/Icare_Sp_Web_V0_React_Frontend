import React, { useContext, useMemo, useState, useEffect } from "react";
import { PopUp, ButtonDark } from "@components";
import { X } from "lucide-react";
import { SearchBar } from "@components";
import { SearchContext, SignInContext } from "@context";
import { getEmployeesByServiceType, updateServiceAcceptance, reassignService } from "@services";

export const ReassignEmployeeList = ({ isOpen, onClose, order, onAssign }) => {
  const { searchQuery } = useContext(SearchContext);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [isAssigning, setIsAssigning] = useState(false);

  const {signInData} = useContext(SignInContext)
  const sp_mobile_number = signInData?.sp?.mobile;
  const sp_id = signInData?.sp?.id;

  console.log("Rasinghan!!: ", sp_mobile_number, sp_id);
  

  useEffect(() => {
    setSelectedEmployeeId(null); // Reset selection when popup opens/changes
    if (isOpen && order) {
      const fetchEmployees = async () => {
        const serviceSubtype = order.service_package?.service_subtype_name;
        if (serviceSubtype) {
          try {
            const data = await getEmployeesByServiceType(
              sp_mobile_number,
              serviceSubtype
            );
            const formattedEmployees = (data || []).map((emp) => ({
              id: emp.sp_employee_id,
              name: emp.employee_name,
              mobile: emp.employee_mobile,
              details: `${emp.employee_qualification || ""} - ${emp.employee_experience || ""}`,
            }));
            setEmployees(formattedEmployees);
          } catch (error) {
            setEmployees([]);
          }
        }
      };
      fetchEmployees();
    } else {
      setEmployees([]); // Clear employees when closed
    }
  }, [isOpen, order, sp_mobile_number]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, employees]);

  const handleSelect = (employeeId) => {
    setSelectedEmployeeId(
      employeeId === selectedEmployeeId ? null : employeeId
    );
  };

  console.log("Sharinghan!!: ", order,);
  

  const handleAssign = async () => {
    if (selectedEmployeeId === null || !order) return;

    setIsAssigning(true);
    try {
      // Determine if this is a new assignment or a reassignment
      const isReassignment = !!order.sp_employee_id;

      if (isReassignment) {
        await reassignService(order, sp_id, selectedEmployeeId);
      } else {
        await updateServiceAcceptance(order, "Accepted", {
          employeeId: selectedEmployeeId,
        });
      }
      onAssign?.(order.sp_appointment_id, isReassignment);
      onClose();
    } catch (error) {
      // Error is already toasted by the centralized apiCall helper
    } finally {
      setIsAssigning(false);
    }
  };

  return (
    <PopUp isOpen={isOpen} onClose={onClose}>
      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h2 className="text-lg font-semibold text-gray-800">
          {order?.sp_employee_id ? "Reassign Employee" : "Assign Employee"}
        </h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-800 transition">
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* SearchBar */}
      <div className="mb-4">
        <SearchBar />
      </div>

      {/* Employee List */}
      <div className="space-y-4 max-h-[60vh] p-4 overflow-y-auto scroll-hide">
        {filteredEmployees.length === 0 ? (
          <p className="text-gray-500 text-sm text-center">No matching employees found.</p>
        ) : (
          filteredEmployees.map((employee) => {
            const isSelected = employee.id === selectedEmployeeId;
            return (
              <div
                key={employee.id}
                onClick={() => handleSelect(employee.id)}
                className={`cursor-pointer bg-gray-50 p-4 rounded-lg transition-all
                  ${
                    isSelected
                      ? "shadow-lg ring-2 ring-primary bg-primary/10"
                      : "shadow-sm"
                  }
                `}
              >
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-800">{employee.name} {order?.sp_employee_id === employee.id && '(Current)'}</p>
                  <span className="font-primary">
                    {employee.mobile}
                  </span>
                </div>
                <p className="font-primary mt-1">{employee.details}</p>
              </div>
            );
          })
        )}
      </div>

      {/* Assign Button */}
      <div className="mt-4">
        <ButtonDark
          onClick={handleAssign}
          className="w-full py-2"
          disabled={selectedEmployeeId === null || isAssigning || selectedEmployeeId === order?.sp_employee_id}
        >
          {isAssigning ? "Submitting..." : (order?.sp_employee_id ? "Reassign" : "Assign")}
        </ButtonDark>
      </div>
    </PopUp>
  );
};
