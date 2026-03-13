// components/EmployeeListPopup.jsx
import React, { useState, useMemo, useContext, useEffect } from "react";
import { PopUp, ButtonDark, SearchBar } from "@components";
import { X } from "lucide-react";
import { SearchContext } from "@context";

export const EmployeeListPopup = ({
  isOpen,
  onClose,
  employees = [],
  currentEmployeeId = null,
  title = "Select Employee",
  confirmText = "Assign",
  onAssign,
  loading = false,
}) => {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const { searchQuery } = useContext(SearchContext);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedEmployeeId(null);
  }, [isOpen]);

  const filtered = useMemo(() => {
    return employees.filter((emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, employees]);

  const handleSubmit = () => {
    if (!selectedEmployeeId || selectedEmployeeId === currentEmployeeId || loading) return;
    onAssign?.(selectedEmployeeId);
  };

  return (
    <PopUp isOpen={isOpen} onClose={onClose}>
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
          <X className="h-5 w-5" />
        </button>
      </div>

      <SearchBar className="mb-4" />

      <div className="space-y-4 max-h-[60vh] p-4 overflow-y-auto scroll-hide">
        {filtered.length === 0 ? (
          <p className="text-gray-500 text-sm text-center">No matching employees found.</p>
        ) : (
          filtered.map((emp) => {
            const isSelected = emp.id === selectedEmployeeId;
            return (
              <div
                key={emp.id}
                onClick={() => setSelectedEmployeeId(isSelected ? null : emp.id)}
                className={`cursor-pointer bg-gray-50 p-4 rounded-lg transition-all ${
                  isSelected ? "shadow-lg ring-2 ring-primary bg-primary/10" : "shadow-sm"
                }`}
              >
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-800">
                    {emp.name} {currentEmployeeId === emp.id && "(Current)"}
                  </p>
                  <span>{emp.mobile}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{emp.details}</p>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-4">
        <ButtonDark
          className="w-full py-2"
          disabled={!selectedEmployeeId || loading || selectedEmployeeId === currentEmployeeId}
          onClick={handleSubmit}
        >
          {loading ? "Submitting..." : confirmText}
        </ButtonDark>
      </div>
    </PopUp>
  );
};
