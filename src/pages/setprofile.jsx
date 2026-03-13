import React, { useState, useEffect, useRef } from "react";
import { Input, ButtonDark, VerificationCard } from "@components";
import { FiUploadCloud } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useSignupContext } from "@context";
import { WELCOME } from "@assets";
import { toast } from "react-toastify";
import { setServiceProfile } from "@services";
import { buildSetProfilePayload } from "@models";
import { MPINPopup } from "@components";

export const SetProfilePage = () => {
  const { signupData } = useSignupContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    shopNumber: "",
    streetName: "",
    city: "",
    state: "",
    pincode: "",
    aadhaarNumber: "",
    panNumber: "",
    gstNumber: "",
    latitude: 0,
    longitude: 0,
    geolocation: "0,0",
    ...signupData,
  });

  const [isMpinPopupOpen, setIsMpinPopupOpen] = useState(true);
  const [errors, setErrors] = useState({});
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [gstFile, setGstFile] = useState(null);
  const aadhaarInputRef = useRef();
  const panInputRef = useRef();
  const gstInputRef = useRef();
  const [showVerification, setShowVerification] = useState(false);

  // Sync signupData into form
  useEffect(() => {
    if (signupData && Object.keys(signupData).length) {
      setFormData(prev => ({ ...prev, ...signupData }));
    }
  }, [signupData]);

  // Get current location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const { latitude, longitude } = pos.coords;
          setFormData(prev => ({
            ...prev,
            latitude,
            longitude,
            geolocation: `${latitude},${longitude}`,
          }));
        },
        () => console.warn("Geolocation permission denied.")
      );
    }
  }, []);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: null })); // Clear error on change
  };

  const handleFileSelect = (type, file) => {
    if (type === "aadhaar") setAadhaarFile(file);
    else if (type === "pan") setPanFile(file);
    else if (type === "gst") setGstFile(file);
  };

  // Validation function
  const validate = () => {
    const newErrors = {};
    if (!formData.phone?.trim()) newErrors.phone = "Phone number is required";
    if (!formData.panNumber?.trim()) newErrors.panNumber = "PAN Number is required";
    if (!formData.aadhaarNumber?.trim()) newErrors.aadhaarNumber = "Aadhaar Number is required";
    if (!formData.gstNumber?.trim()) newErrors.gstNumber = "GST Number is required";

    // Optional: You can add more validation (email format, pincode length, etc.)
    if (!formData.businessName?.trim()) newErrors.businessName = "Business Name is required";
    if (!formData.firstName?.trim()) newErrors.firstName = "First Name is required";
    if (!formData.lastName?.trim()) newErrors.lastName = "Last Name is required";
    if (!formData.email?.trim()) newErrors.email = "Email is required";
    if (!formData.shopNumber?.trim()) newErrors.shopNumber = "Shop/Flat Number is required";
    if (!formData.streetName?.trim()) newErrors.streetName = "Street Name is required";
    if (!formData.city?.trim()) newErrors.city = "City is required";
    if (!formData.state?.trim()) newErrors.state = "State is required";
    if (!formData.pincode?.trim()) newErrors.pincode = "Pincode is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!validate()) {
      toast.info("Ensure the form validation before submitting.");
      return;
    }

    try {
      const payload = buildSetProfilePayload(formData);
      await setServiceProfile(payload);
      setShowVerification(true);
    } catch (err) {
      toast.error(err.message || "Submission failed");
      console.error("Submission error:", err);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-3 bg-primaryLight">
      <div className="hidden lg:flex bg-white justify-center items-top">
        <img src={WELCOME} alt="Welcome" className="max-w-full h-[100vh]" />
      </div>

      <div className="col-span-2 flex flex-col items-center justify-center px-4">
        <h3 className="text-2xl font-bold text-primary mb-2">Set Your Profile</h3>

        <form onSubmit={handleSubmit} className="w-full max-w-6xl p-2 overflow-y-auto scroll-hide">

          <div className="mb-4">
            <Input
              label="Business Name"
              value={formData.businessName}
              onChange={e => handleChange("businessName", e.target.value)}
              error={errors.businessName}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="First Name"
              value={formData.firstName}
              onChange={e => handleChange("firstName", e.target.value)}
              error={errors.firstName}
            />
            <Input
              label="Last Name"
              value={formData.lastName}
              onChange={e => handleChange("lastName", e.target.value)}
              error={errors.lastName}
            />
            <Input
              label="Phone"
              value={formData.phone}
              onChange={e => handleChange("phone", e.target.value)}
              error={errors.phone}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <Input
              label="Email"
              value={formData.email}
              onChange={e => handleChange("email", e.target.value)}
              error={errors.email}
            />
            <Input
              label="Shop/Flat Number"
              value={formData.shopNumber}
              onChange={e => handleChange("shopNumber", e.target.value)}
              error={errors.shopNumber}
            />
            <Input
              label="Street Name"
              value={formData.streetName}
              onChange={e => handleChange("streetName", e.target.value)}
              error={errors.streetName}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <Input
              label="City"
              value={formData.city}
              onChange={e => handleChange("city", e.target.value)}
              error={errors.city}
            />
            <Input
              label="State"
              value={formData.state}
              onChange={e => handleChange("state", e.target.value)}
              error={errors.state}
            />
            <Input
              label="Pincode"
              value={formData.pincode}
              onChange={e => handleChange("pincode", e.target.value)}
              error={errors.pincode}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <Input
              label="Aadhaar Number"
              value={formData.aadhaarNumber}
              onChange={e => handleChange("aadhaarNumber", e.target.value)}
              error={errors.aadhaarNumber}
            />
            <Input
              label="PAN Number"
              value={formData.panNumber}
              onChange={e => handleChange("panNumber", e.target.value)}
              error={errors.panNumber}
            />
            <Input
              label="GST Number"
              value={formData.gstNumber}
              onChange={e => handleChange("gstNumber", e.target.value)}
              error={errors.gstNumber}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <UploadInput
              label="Upload Aadhaar"
              file={aadhaarFile}
              inputRef={aadhaarInputRef}
              onChange={file => handleFileSelect("aadhaar", file)}
            />
            <UploadInput
              label="Upload PAN"
              file={panFile}
              inputRef={panInputRef}
              onChange={file => handleFileSelect("pan", file)}
            />
            <UploadInput
              label="Upload GST"
              file={gstFile}
              inputRef={gstInputRef}
              onChange={file => handleFileSelect("gst", file)}
            />
          </div>

          <div className="text-end">
            <ButtonDark type="submit" className="px-4 py-2 mt-6">
              Save Profile
            </ButtonDark>
          </div>
        </form>
      </div>

      <VerificationCard
        isOpen={showVerification}
        onClose={() => setShowVerification(false)}
        phoneNumber={formData.phone}
      />
      <MPINPopup
        isOpen={isMpinPopupOpen}
        onClose={() => setIsMpinPopupOpen(false)}
        onSubmit={mpin => {
          console.log("MPIN:", mpin);
        }}
        mobile={formData.phone}
        disableOutsideClick={true}
      />

    </div>

  );
};

const UploadInput = ({ label, file, inputRef, onChange }) => (
  <div
    onClick={() => inputRef.current?.click()}
    className="border-2 border-dashed border-gray-300 p-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-gray-50 mt-2"
  >
    <FiUploadCloud className="text-xl text-primary" />
    <span className="text-sm text-primary">{file?.name || label}</span>
    <input
      ref={inputRef}
      type="file"
      className="hidden"
      accept="image/*,application/pdf"
      onChange={e => onChange(e.target.files[0])}
    />


  </div>
);

// import React, { useState, useEffect, useRef } from "react";
// import { Input, ButtonDark, VerificationCard } from "@components";
// import { FiUploadCloud } from "react-icons/fi";
// import { useNavigate } from "react-router-dom";
// import { useSignupContext } from "@context";
// import { WELCOME } from "@assets";
// import { toast } from "react-toastify";
// import { setServiceProfile } from "@services";
// import { buildSetProfilePayload } from "@models";
// import { MPINPopup } from "@components";

// export const SetProfilePage = () => {
//   const { signupData } = useSignupContext();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     businessName: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     shopNumber: "",
//     streetName: "",
//     city: "",
//     state: "",
//     pincode: "",
//     aadhaarNumber: "",
//     panNumber: "",
//     gstNumber: "",
//     latitude: 0,
//     longitude: 0,
//     geolocation: "0,0",
//     ...signupData,
//   });

//   const [isMpinPopupOpen, setIsMpinPopupOpen] = useState(true);
//   const [errors, setErrors] = useState({});
//   const [aadhaarFile, setAadhaarFile] = useState(null);
//   const [panFile, setPanFile] = useState(null);
//   const [gstFile, setGstFile] = useState(null);
//   const aadhaarInputRef = useRef();
//   const panInputRef = useRef();
//   const gstInputRef = useRef();
//   const [showVerification, setShowVerification] = useState(false);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (signupData && Object.keys(signupData).length) {
//       setFormData(prev => ({ ...prev, ...signupData }));
//     }
//   }, [signupData]);

//   useEffect(() => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         pos => {
//           const { latitude, longitude } = pos.coords;
//           setFormData(prev => ({
//             ...prev,
//             latitude,
//             longitude,
//             geolocation: `${latitude},${longitude}`,
//           }));
//         },
//         () => console.warn("Geolocation permission denied.")
//       );
//     }
//   }, []);

//   const handleChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//     setErrors(prev => ({ ...prev, [field]: null }));
//   };

//   const handleFileSelect = (type, file) => {
//     if (type === "aadhaar") setAadhaarFile(file);
//     else if (type === "pan") setPanFile(file);
//     else if (type === "gst") setGstFile(file);
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.phone?.trim()) newErrors.phone = "Phone number is required";
//     if (!formData.panNumber?.trim()) newErrors.panNumber = "PAN Number is required";
//     if (!formData.aadhaarNumber?.trim()) newErrors.aadhaarNumber = "Aadhaar Number is required";
//     if (!formData.gstNumber?.trim()) newErrors.gstNumber = "GST Number is required";
//     if (!formData.businessName?.trim()) newErrors.businessName = "Business Name is required";
//     if (!formData.firstName?.trim()) newErrors.firstName = "First Name is required";
//     if (!formData.lastName?.trim()) newErrors.lastName = "Last Name is required";
//     if (!formData.email?.trim()) newErrors.email = "Email is required";
//     if (!formData.shopNumber?.trim()) newErrors.shopNumber = "Shop/Flat Number is required";
//     if (!formData.streetName?.trim()) newErrors.streetName = "Street Name is required";
//     if (!formData.city?.trim()) newErrors.city = "City is required";
//     if (!formData.state?.trim()) newErrors.state = "State is required";
//     if (!formData.pincode?.trim()) newErrors.pincode = "Pincode is required";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();

//     if (!validate()) {
//       toast.info("Ensure the form validation before submitting.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const payload = buildSetProfilePayload(formData);
//       await setServiceProfile(payload);
//       setShowVerification(true);
//     } catch (err) {
//       toast.error(err.message || "Submission failed");
//       console.error("Submission error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen grid grid-cols-1 lg:grid-cols-3 bg-primaryLight">
//       <div className="hidden lg:flex bg-white justify-center items-top">
//         <img src={WELCOME} alt="Welcome" className="max-w-full h-[100vh]" />
//       </div>

//       <div className="col-span-2 flex flex-col items-center justify-center px-4">
//         <h3 className="text-2xl font-bold text-primary mb-2">Set Your Profile</h3>

//         <form onSubmit={handleSubmit} className="w-full max-w-6xl p-2 overflow-y-auto scroll-hide">

//           {/* All your Input components here unchanged */}

//           <div className="text-end">
//             <ButtonDark type="submit" className="px-4 py-2 mt-6" disabled={loading}>
//               {loading ? "Saving..." : "Save Profile"}
//             </ButtonDark>
//           </div>
//         </form>
//       </div>

//       <VerificationCard
//         isOpen={showVerification}
//         onClose={() => setShowVerification(false)}
//         phoneNumber={formData.phone}
//       />
//       <MPINPopup
//         isOpen={isMpinPopupOpen}
//         onClose={() => setIsMpinPopupOpen(false)}
//         onSubmit={mpin => {
//           console.log("MPIN:", mpin);
//         }}
//         mobile={formData.phone}
//         disableOutsideClick={true}
//       />
//     </div>
//   );
// };

// const UploadInput = ({ label, file, inputRef, onChange }) => (
//   <div
//     onClick={() => inputRef.current?.click()}
//     className="border-2 border-dashed border-gray-300 p-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-gray-50 mt-2"
//   >
//     <FiUploadCloud className="text-xl text-primary" />
//     <span className="text-sm text-primary">{file?.name || label}</span>
//     <input
//       ref={inputRef}
//       type="file"
//       className="hidden"
//       accept="image/*,application/pdf"
//       onChange={e => onChange(e.target.files[0])}
//     />
//   </div>
// );

