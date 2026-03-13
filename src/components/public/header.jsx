import React, { useState, useRef, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import { FaBell, FaUserCircle } from "react-icons/fa";
import { SearchBar } from "./searchbar";
import { NotificationCard } from "./notificationcard";
import { ProfilePopup } from "./profileview";
import { SignInContext } from "@context";
import { getServiceProviderProfile } from "@services";

export const Header = () => {
  const location = useLocation();
  const { signInData } = useContext(SignInContext);
  const spMobileNumber = signInData?.sp?.mobile;

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [profileError, setProfileError] = useState(null);

  const notificationsRef = useRef();

  const notifications = [
    { title: "New Order Received", message: "Order #234 has been placed successfully.", time: "2 mins ago" },
    { title: "Invoice Paid", message: "Invoice #123 has been marked as paid.", time: "1 hour ago" },
    { title: "New Employee Added", time: "Today, 9:30 AM" },
  ];

  const getHeaderTitle = () => {
    switch (location.pathname) {
      case "/dashboard": return "Dashboard";
      case "/orders": return "Orders";
      case "/invoices": return "Invoices";
      case "/employees": return "Employees";
      case "/packages": return "Packages";
      case "/dcpackages": return "Packages";
      case "/services": return "Services";
      case "/dcemployees": return "Employees";
      case "/dcslots": return "Slots";
      default: return "Dashboard";
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch profile data when popup opens and mobile number is available
  useEffect(() => {
    if (!showProfilePopup || !spMobileNumber) return;

    setLoadingProfile(true);
    setProfileError(null);

    getServiceProviderProfile(spMobileNumber)
      .then((profile) => {
        setProfileData({
          businessName: profile.sp_name || "",
          firstName: profile.associate_type === "individual" ? profile.sp_name : "",
          mobile: profile.contact?.sp_mobilenumber || "",
          email: profile.contact?.sp_email || "",
          address: profile.contact?.sp_address || "",
          panNumber: profile.pan_number || "",
          aadharNumber: profile.aadhar_number || "",
          gstNumber: profile.gst_number || "",
          imageUrl: "", // fallback handled in ProfilePopup
        });
      })
      .catch((err) => {
        setProfileError(err.message || "Failed to load profile");
        setProfileData(null);
      })
      .finally(() => setLoadingProfile(false));
  }, [showProfilePopup, spMobileNumber]);

  return (
    <>
      <header className="w-full bg-colors-primaryLight px-1 py-1 relative">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-gray-500 whitespace-nowrap">
            <span className="font-page-title">{getHeaderTitle()}</span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end w-full relative">
            <SearchBar />
            <div className="flex items-center gap-4 justify-end me-5 relative" ref={notificationsRef}>
              <FaBell
                className="text-xl text-gray-600 cursor-pointer hover:text-primary me-3"
                onClick={() => setShowNotifications((prev) => !prev)}
              />
              <FaUserCircle
                className="text-2xl text-gray-600 cursor-pointer hover:text-primary me-3"
                onClick={() => setShowProfilePopup(true)}
              />
              {showNotifications && (
                <NotificationCard
                  notifications={notifications}
                  onClose={() => setShowNotifications(false)}
                  isVisible={showNotifications}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Profile Popup */}
      {showProfilePopup && (
        loadingProfile ? (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white p-6 rounded shadow">Loading profile...</div>
          </div>
        ) : profileError ? (
          <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-40 z-50 p-6">
            <div className="bg-white p-6 rounded shadow mb-4 text-red-600">
              Error loading profile: {profileError}
            </div>
            <button
              onClick={() => setShowProfilePopup(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Close
            </button>
          </div>
        ) : (
          <ProfilePopup
            isOpen={showProfilePopup}
            onClose={() => setShowProfilePopup(false)}
            data={profileData}
          />
        )
      )}
    </>
  );
};
