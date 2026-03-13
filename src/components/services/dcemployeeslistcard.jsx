// @components/DCEmployeesListCard.jsx
import React, { useState, useEffect, useMemo } from "react";
// Assuming these are correctly imported from your @services entry point
import { getServiceEployeesList, assignAppointmentItem } from "@services";
import { toast } from "react-toastify";
import { SearchBar, ButtonDark, PopUp } from "@components";
import { X } from "lucide-react";

export const DCEmployeesListCard = ({
  isOpen,
  onClose,
  spId,
  assignType = "collection", // "collection" or "processing"
  item, // The specific item object to assign an employee to
  onAssign, // Callback after successful assignment (optional, for parent to react)
}) => {
  // State to hold the entire grouped employee data from the API
  const [allGroupedEmployees, setAllGroupedEmployees] = useState({});
  // State for the currently active service type tab ("lab" or "imaging")
  const [activeServiceTypeTab, setActiveServiceTypeTab] = useState("lab");
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!isOpen || !spId || !item) {
      // Reset states when the modal is closed or essential props are missing
      setAllGroupedEmployees({});
      setSelectedEmployeeId(null);
      setSearchQuery("");
      setLoadingEmployees(false); // Ensure loading is false if not open
      return;
    }

    const fetchEmployees = async () => {
      try {
        setLoadingEmployees(true);
        const response = await getServiceEployeesList(spId);
        const fetchedEmployees = response.employees || {};
        setAllGroupedEmployees(fetchedEmployees); // Store the entire grouped data

        // console.log("100ahm...IKIGAIIIII", fetchedEmployees); // Keep this for debugging if needed

        // Determine initial active tab based on the item's type
        const itemType = (item.item_type || "").toLowerCase();
        if (itemType.includes("lab")) {
          setActiveServiceTypeTab("lab");
        } else if (itemType.includes("imaging")) {
          setActiveServiceTypeTab("imaging");
        } else {
          setActiveServiceTypeTab("lab"); // Default to "lab" if type is neither or unknown
        }

      } catch (error) {
        console.error("Failed to fetch employees", error);
        toast.error("Could not load employee list.");
        setAllGroupedEmployees({}); // Clear data on error
      } finally {
        setLoadingEmployees(false);
      }
    };

    fetchEmployees();
  }, [isOpen, spId, item]); // Depend on isOpen, spId, and item to trigger fetch

  // Memoized list of employees to display based on active tab, assignType, and search query
  const displayedEmployees = useMemo(() => {
    const currentServiceTypeData = allGroupedEmployees[activeServiceTypeTab];
    if (!currentServiceTypeData) return [];

    let list = currentServiceTypeData[assignType] || [];

    // --- NEW FILTERING LOGIC: Filter by employee's own dc_service_type ---
    if (activeServiceTypeTab === "lab") {
      list = list.filter(emp => (emp.dc_service_type || '').toLowerCase() === "lab");
    } else if (activeServiceTypeTab === "imaging") {
      // If "imaging" tab is selected, filter employees with dc_service_type "Imaging"
      list = list.filter(emp => (emp.dc_service_type || '').toLowerCase() === "imaging");
    }
    // No else block needed as the tab names are specific to "lab" and "imaging" types.

    // Deduplicate the list based on dc_employee_id (to handle API duplicates)
    const uniqueEmployeesMap = new Map();
    list.forEach(emp => {
      if (!uniqueEmployeesMap.has(emp.dc_employee_id)) {
        uniqueEmployeesMap.set(emp.dc_employee_id, emp);
      }
    });
    const deduplicatedList = Array.from(uniqueEmployeesMap.values());

    // Format the data and then filter by search query
    const formatted = deduplicatedList.map((emp) => ({
      id: emp.dc_employee_id,
      name: emp.employee_name,
      mobile: emp.employee_mobile,
      type: emp.dc_service_type,
    }));

    return formatted.filter((emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allGroupedEmployees, activeServiceTypeTab, assignType, searchQuery]); // Dependencies are correct

  const handleSelect = (id) => {
    setSelectedEmployeeId(id === selectedEmployeeId ? null : id);
  };

  const handleAssign = async () => {
    // Find the selected employee from the *currently displayed* list
    const selectedEmployee = displayedEmployees.find((emp) => emp.id === selectedEmployeeId);

    if (!selectedEmployee || !item || !item.appointment_item_id || !spId) {
      toast.error("Missing data for assignment.");
      return;
    }

    const assignmentParams = {
      appointmentItemId: item.appointment_item_id,
      employeeId: selectedEmployee.id,
      assignType: assignType,
      status: "assigned", // The status to send with the assignment
      spId: spId,
    };

    try {
      setAssigning(true);
      await assignAppointmentItem(assignmentParams); // Call the service with raw parameters
      // toast.success("Employee assigned successfully!");
      onAssign?.(selectedEmployee); // Notify parent component of successful assignment
      onClose(); // Close the popup
    } catch (error) {
      console.error("Failed to assign employee:", error);
      toast.error("Failed to assign employee.");
    } finally {
      setAssigning(false);
    }
  };

  return (
    <PopUp isOpen={isOpen} onClose={onClose} className="max-w-md">
      <button
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        onClick={onClose}
        aria-label="Close employee list"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="flex flex-col gap-4 px-2">
        <h2 className="text-lg font-semibold text-center">
          Assign Employee for <span className="text-blue-600 capitalize">{assignType}</span>
        </h2>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search employee..."
        />

        {/* Tabs for Lab and Imaging Employees */}
        <div className="flex justify-center gap-4 mt-2">
          <button
            onClick={() => setActiveServiceTypeTab("lab")}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeServiceTypeTab === "lab"
                ? "bg-primary text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Lab Employees
          </button>
          <button
            onClick={() => setActiveServiceTypeTab("imaging")}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeServiceTypeTab === "imaging"
                ? "bg-primary text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Imaging Employees
          </button>
          {/* Add more buttons here if your API response contains other service types */}
        </div>

        {loadingEmployees ? (
          <p className="text-center">Loading employees...</p>
        ) : displayedEmployees.length === 0 ? (
          <p className="text-center text-gray-500">No employees found for {activeServiceTypeTab} {assignType}.</p>
        ) : (
          <div className="space-y-3 max-h-[50vh] overflow-y-auto pxy-2 scroll-hide">
            {displayedEmployees.map((emp, index) => {
              const isSelected = emp.id === selectedEmployeeId;
              return (
                <div
                  // Using emp.id and index as a composite key due to potential duplicate IDs in API response
                  key={`${emp.id}-${index}`}
                  onClick={() => handleSelect(emp.id)}
                  className={`cursor-pointer p-4 rounded-lg transition-all border ${
                    isSelected
                      ? "bg-primary/10 border-primary ring-primary"
                      : "bg-white hover:shadow-sm"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-800">{emp.name}</p>
                    <span className="text-sm text-gray-500">{emp.mobile}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{emp.type}</p>
                </div>
              );
            })}
          </div>
        )}

        <ButtonDark
          className=" px-2 py-2"
          disabled={!selectedEmployeeId || assigning}
          onClick={handleAssign}
        >
          {assigning ? "Assigning..." : "Assign"}
        </ButtonDark>
      </div>
    </PopUp>
  );
};