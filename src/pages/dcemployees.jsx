import React, { useState, useEffect, useMemo, useContext } from "react";
import { useLocation } from "react-router-dom";
import {
    ButtonDark,
    DCEmployeeCard,
    AddDCEmployeeDrawer,
    UpdateDCEmployeeDrawer,
    Layout,
    DcEmployeeDetails,
    ICSpinner
} from "@components";
import { useGlobalSearch } from "@hooks";
import { getDcEmployees } from "@services";
import { HiOutlineUserGroup, HiOutlineUser } from "react-icons/hi2";
import { SignInContext } from "@context";

export const DCEmployeesPage = () => {
    const [allEmployees, setAllEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
    const [isUpdateDrawerOpen, setIsUpdateDrawerOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [activeTab, setActiveTab] = useState("All");

    const location = useLocation();
    const { signInData } = useContext(SignInContext);
    const spMobileNumber = signInData?.sp?.mobile;
    const spId = signInData?.sp?.id;

    // Fetch employees
    const fetchEmployees = async () => {
        if (!spMobileNumber) {
            setError("Service Provider mobile number missing.");
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        try {
            const data = await getDcEmployees(spId);
            setAllEmployees(data || []);
            setError(null);
        } catch (err) {
            console.error("Error fetching DC employees:", err);
            setError("Failed to load employees.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleAddSuccess = () => fetchEmployees();

    const tabFilteredEmployees = useMemo(() => {
        if (activeTab === "All") return allEmployees;
        return allEmployees.filter((emp) => emp.serviceType === activeTab);
    }, [activeTab, allEmployees]);

    const searchFilteredEmployees = useGlobalSearch(tabFilteredEmployees, [
        "employee_name",
        "employee_email",
        "employee_mobile",
        "dc_service_type",
        "employee_qualification",
    ]);

    const tabs = [
        { key: "All", label: "All", icon: HiOutlineUserGroup },
        { key: "Lab", label: "Lab", icon: HiOutlineUser },
        { key: "Imaging", label: "Imaging", icon: HiOutlineUser },
    ];

    const handleCardClick = (employee) => {
        setSelectedEmployee(employee);
        setShowDetailsModal(true);
    };

    const handleEditClick = (employee) => {
        setSelectedEmployee(employee);
        setIsUpdateDrawerOpen(true);
    };

    const handleUpdate = (updatedData) => {
        setIsUpdateDrawerOpen(false);
        fetchEmployees();
    };

    if (error) {
        return (
            <Layout>
                <div className="flex flex-col justify-center items-center h-full text-center p-4">
                    <p className="text-lg text-primaryfont-semibold">Try again later</p>
                    <p className="text-gray-600 mt-2">{error}</p>
                </div>
            </Layout>
        );
    }

    if (isLoading) {
        return (
            <Layout>
                <ICSpinner />
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="flex justify-end my-4">
                <ButtonDark className="px-4 py-2" onClick={() => setIsAddDrawerOpen(true)}>
                    Add Employee
                </ButtonDark>
            </div>

            {/* Tabs */}
            <div className="relative flex gap-6 mb-6">
                {tabs.map(({ key, label, icon: Icon }) => (
                    <button key={key} onClick={() => setActiveTab(key)} className="relative w-[150px] flex flex-col items-center">
                        <div
                            className={`flex items-center justify-center gap-2 font-sans h-[40px] transition-all duration-300 ${activeTab === key ? "text-primary font-bold" : "text-gray-500 font-bold hover:text-primary"
                                }`}
                            style={{ width: "150px" }}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-sm">{label}</span>
                        </div>
                        {activeTab === key && (
                            <span className="absolute bottom-0 left-0 w-[150px] h-[2px] bg-primary rounded" />
                        )}
                    </button>
                ))}
            </div>

            {/* Employee Cards */}
            <div className="h-[calc(100vh-160px)] overflow-y-auto pr-2 scroll-hide">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {searchFilteredEmployees.length > 0 ? (
                        searchFilteredEmployees.map((emp) => (
                            <DCEmployeeCard
                                key={emp.id}
                                employee={emp}
                                onClick={() => handleCardClick(emp)}
                                onEdit={() => handleEditClick(emp)}
                            />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500 mt-10">No employees found.</p>
                    )}
                </div>
            </div>

            {/* Add Drawer */}
            <AddDCEmployeeDrawer
                isOpen={isAddDrawerOpen}
                onClose={() => setIsAddDrawerOpen(false)}
                onSuccess={handleAddSuccess}
                spId={spId}
            />

            {/* Update Drawer */}
            <UpdateDCEmployeeDrawer
                isOpen={isUpdateDrawerOpen}
                onClose={() => setIsUpdateDrawerOpen(false)}
                employee={selectedEmployee}
                spId={spId}
                onUpdate={handleUpdate}
                spMobileNumber={spMobileNumber}
            />

            {/* Employee Details Modal */}
            {showDetailsModal && selectedEmployee && (
                <DcEmployeeDetails
                    isOpen={showDetailsModal}
                    onClose={() => setShowDetailsModal(false)}
                    onEdit={(data) => {
                        setSelectedEmployee(data);
                        setIsUpdateDrawerOpen(true);
                        setShowDetailsModal(false);
                    }}
                    employee={selectedEmployee}
                />
            )}
        </Layout>
    );
};
