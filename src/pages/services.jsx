// src/pages/ServicesPage.jsx
import React, { useState, useEffect, useContext } from "react";
import {
  ServiceListSection,
  Layout,
  DCAppointmentDetails,
} from "@components";
import { getServicesList } from "@services";
import { useGlobalSearch } from "@hooks";
import { SignInContext } from "@context";

import {
  HiOutlineClipboardDocumentList,
  HiOutlineUserGroup,
  HiOutlineBeaker,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
} from "react-icons/hi2";

const tabs = [
  { key: "listed", label: "Scheduled", icon: HiOutlineClipboardDocumentList },
  { key: "assigned", label: "Assigned", icon: HiOutlineUserGroup },
  { key: "ongoing", label: "Ongoing", icon: HiOutlineBeaker },
  { key: "completed", label: "Completed", icon: HiOutlineCheckCircle },
  { key: "cancelled", label: "Cancelled", icon: HiOutlineXCircle },
];

export const ServicesPage = () => {
  const { signInData } = useContext(SignInContext);
  const sp_mobile_number = signInData?.sp?.mobile;
  const spId = signInData?.sp?.id;

  const [services, setServices] = useState([]);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [viewDetails, setViewDetails] = useState(false);
  const [activeTab, setActiveTab] = useState("listed");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all appointments
  const fetchServices = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getServicesList(spId);
      const serviceList = response.appointments || [];
      setServices(serviceList);
    } catch (err) {
      console.error("Failed to fetch services:", err);
      setServices([]);
      setError("Failed to load services. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sp_mobile_number) {
      fetchServices();
    }
  }, [sp_mobile_number]);

  const filteredServices = useGlobalSearch(services, [
    "subscriber_name",
    "mobile_number",
    "status",
  ]).filter((service) => service.status === activeTab);

  const handleViewDetails = (appointment) => {
    setSelectedServiceId(appointment.appointment_id);
    setSelectedAppointment(appointment);
    setViewDetails(true);
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-[60vh]">
          <p className="text-gray-500 text-lg">Loading services...</p>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-[60vh] text-center">
          <p className="text-primary font-semibold">{error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Tabs */}
      <div className="relative flex gap-10 mb-6">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className="relative w-[160px] flex flex-col items-center"
          >
            <div
              className={`flex items-center justify-center gap-2 h-[40px] transition-all duration-300 ${
                activeTab === key
                  ? "text-primary font-semibold"
                  : "text-gray-500 hover:text-primary font-bold"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{label}</span>
            </div>

            {activeTab === key && (
              <span className="absolute bottom-0 left-0 w-[160px] h-[2px] bg-primary rounded" />
            )}
          </button>
        ))}
      </div>

      {/* Service Cards */}
      <ServiceListSection
        appointments={filteredServices}
        selectedId={selectedServiceId}
        onView={handleViewDetails}
      />

      {/* Appointment Details Popup */}
      <DCAppointmentDetails
        isOpen={viewDetails}
        onClose={() => setViewDetails(false)}
        appointment={selectedAppointment}
        onAssign={fetchServices}
        spId={spId}
      />
    </Layout>
  );
};
