// import React, { useEffect, useState } from "react";
// import { Input, ButtonDark, DropdownSelect } from "@components";
// import { LOGO } from "@assets";
// import { useNavigate } from "react-router-dom";
// import { useSignupContext } from "@context";
// import { toast } from "react-toastify";
// import { signUp, getServiceCategories } from "@services";
// import { buildSignupPayload } from "@models";

// export const SignUpPage = () => {
//   const navigate = useNavigate();
//   const { setSignupData } = useSignupContext();

//   const [formData, setFormData] = useState({
//     serviceType: [], // array for multi-select
//     businessName: "",
//     // firstName: "",
//     // lastName: "",
//     email: "",
//     shopNumber: "",
//     streetName: "",
//     city: "",
//     state: "",
//     pincode: "",
//     phone: "",
//   });

//   const [formErrors, setFormErrors] = useState({});
//   const [categories, setCategories] = useState([]);
//   const [dropdownOptions, setDropdownOptions] = useState([]);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await getServiceCategories();
//         setCategories(res);
//         const options = res.map(cat => ({
//           label: cat.service_category_name,
//           value: cat.service_category_id,
//         }));
//         setDropdownOptions(options);
//       } catch (error) {
//         toast.error("Failed to load service categories.");
//       }
//     };
//     fetchCategories();
//   }, []);

// const handleChange = (field, value) => {
//   if (field === "serviceType") {
//     const selectedLabels = value.map(v =>
//       v.label?.toLowerCase?.().trim() || ""
//     );

//     const hasDiagnostic = selectedLabels.some(l => l.includes("diagnostic"));
//     const hasNursing = selectedLabels.some(l => l.includes("nursing"));
//     const hasTherapy = selectedLabels.some(l =>
//       ["therapy", "theraphy"].some(t => l.includes(t))
//     );

//     if (hasDiagnostic && value.length > 1) {
//       toast.error("Diagnostics cannot be selected with other services.");
//       return;
//     }

//     if (value.length > 2) {
//       toast.error("Only Nursing and Therapy can be selected together.");
//       return;
//     }

//     if (value.length === 2 && !(hasNursing && hasTherapy)) {
//       toast.error("Only Nursing and Therapy can be selected together.");
//       return;
//     }

//     setFormData(prev => ({ ...prev, serviceType: value }));
//   } else {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   }
// };






//   const validateForm = () => {
//     const errors = {};
//     const requiredFields = [
//       "serviceType",
//       "businessName",
//       // "firstName",
//       // "lastName",
//       "email",
//       "shopNumber",
//       "streetName",
//       "city",
//       "state",
//       "pincode",
//       "phone",
//     ];

//     requiredFields.forEach(field => {
//       const value = formData[field];
//       if (Array.isArray(value)) {
//         if (!value.length) errors[field] = true;
//       } else {
//         if (!value || !value.trim()) errors[field] = true;
//       }
//     });

//     // Email format regex (simple)
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (formData.email && !emailRegex.test(formData.email)) {
//       errors.email = true;
//     }

//     // Phone format regex (10 digits only)
//     const phoneRegex = /^\d{10}$/;
//     if (formData.phone && !phoneRegex.test(formData.phone)) {
//       errors.phone = true;
//     }

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     if (!validateForm()) {
//       toast.info("Please fill all required fields correctly.");
//       return;
//     }

//     try {
//       const payload = buildSignupPayload(formData, categories);
//       await signUp(payload);
//       setSignupData(formData);
//       navigate("/setprofile");
//     } catch (error) {
//       console.error("Signup failed:", error);
//       toast.error("Signup failed. Please try again.");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-around bg-gradient-to-tr from-white via-white/90 to-[#B8C7F5] scroll-hide">
//       <div className="w-full max-w-8xl mx-8 flex flex-col lg:flex-row items-center justify-between p-2 sm:p-10">

//         {/* Left Section */}
//         <div className="lg:w-1/2 w-full mb-10 lg:mb-0 min-h-[400px]">
//           <img src={LOGO} alt="iCare Logo" className="h-20 w-50 mr-4 mb-4" />
//           <p className="text-lg font-medium mb-8">
//             Join iCare to grow your Service Business
//           </p>
//           {[1, 2, 3].map(i => (
//             <div key={i} className="mb-24">
//               <h3 className="text-md font-semibold mb-4">Expand your reach</h3>
//               <p className="text-sm text-gray-500">
//                 Connect with more customers and offer your services efficiently
//                 with our all‑in‑one platform.
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Right Section */}
//         <div className="lg:w-1/2 w-full bg-[#F9FAFB] border border-gray-200 rounded-2xl p-4 sm:p-6">
//           <form onSubmit={handleSubmit}>
//             <h4 className="text-lg font-semibold text-center mb-4">
//               Please Fill The Form To Register
//             </h4>

//             <div className="mb-4">
//               <DropdownSelect
//                 name="serviceType"
//                 label="Service Type"
//                 options={dropdownOptions}
//                 value={formData.serviceType}
//                 onChange={(name, val) => handleChange(name, val)}
//                 isMulti={true}
//                 required={true}
//                 error={formErrors.serviceType}
//               />

//             </div>

//             <div className="flex flex-col sm:flex-row gap-4 mb-2">
//               <Input
//                 label="Business Name"
//                 placeholder="Business Name"
//                 value={formData.businessName}
//                 onChange={e => handleChange("businessName", e.target.value)}
//                 required
//                 error={formErrors.businessName}
//               />
//               <Input
//                 label="Phone Number"
//                 placeholder="Phone Number"
//                 value={formData.phone}
//                 onChange={e => handleChange("phone", e.target.value)}
//                 required
//                 error={formErrors.phone}
//               />
//             </div>

//             <div className="mb-2">
//               <Input
//                 label="Email"
//                 placeholder="Email"
//                 value={formData.email}
//                 onChange={e => handleChange("email", e.target.value)}
//                 required
//                 error={formErrors.email}
//               />
//             </div>

//             <div className="mb-4">
//               <Input
//                 label="Shop/Flat Number"
//                 placeholder="Shop/Flat Number"
//                 value={formData.shopNumber}
//                 onChange={e => handleChange("shopNumber", e.target.value)}
//                 required
//                 error={formErrors.shopNumber}
//               />
//             </div>

//             <div className="flex flex-col sm:flex-row gap-4 mb-4">
//               <Input
//                 label="Street Name/Road Name"
//                 placeholder="Street Name/Road Name"
//                 value={formData.streetName}
//                 onChange={e => handleChange("streetName", e.target.value)}
//                 required
//                 error={formErrors.streetName}
//               />
//               <Input
//                 label="City"
//                 placeholder="City"
//                 value={formData.city}
//                 onChange={e => handleChange("city", e.target.value)}
//                 required
//                 error={formErrors.city}
//               />
//             </div>

//             <div className="flex flex-col sm:flex-row gap-4 mb-4">
//               <Input
//                 label="State"
//                 placeholder="State"
//                 value={formData.state}
//                 onChange={e => handleChange("state", e.target.value)}
//                 required
//                 error={formErrors.state}
//               />
//               <Input
//                 label="Pincode"
//                 placeholder="Pincode"
//                 value={formData.pincode}
//                 onChange={e => handleChange("pincode", e.target.value)}
//                 required
//                 error={formErrors.pincode}
//               />
//             </div>

//             <ButtonDark type="submit" className="w-full py-2">
//               Register Now
//             </ButtonDark>

//             <div className="flex justify-center mt-4">
//               <span className="text-sm text-gray-600">
//                 Already have an account?
//               </span>
//               <span
//                 onClick={() => navigate("/")}
//                 className="text-primary ml-1 cursor-pointer"
//               >
//                 Sign In
//               </span>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

import { getFCMToken } from "@notifications";
import React, { useState, useEffect } from "react";
import { Input, ButtonDark, ICSpinner } from "@components";
import { LOGO } from "@assets";
import { useNavigate } from "react-router-dom";
import { useSignupContext } from "@context";
import { toast } from "react-toastify";
import { signUp, getServiceCategories } from "@services";
import { buildSignupPayload } from "@models";

export const SignUpPage = () => {
  const navigate = useNavigate();
  const { setSignupData } = useSignupContext();

  const [formData, setFormData] = useState({
    serviceType: [],
    businessName: "",
    email: "",
    shopNumber: "",
    streetName: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
    agreeToTerms: false, // Added for the new checkbox
  });

  const [formErrors, setFormErrors] = useState({});
  const [categories, setCategories] = useState([]);
  const [grouped, setGrouped] = useState({
    healthCare: [],
    diagnostics: []
  });
  const [isLoading, setIsLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  // Load and group service categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        const res = await getServiceCategories();
        console.log("API Response:", res);

        const cats = res || []; // Corrected: Directly use 'res' as the categories array
        setCategories(cats);

        const healthCare = cats.filter(cat => {
          const name = cat.service_category_name.toLowerCase();
          return name.includes('nursing') || name.includes('therapy');
        });

        const diagnostics = cats.filter(cat =>
          cat.service_category_name.toLowerCase().includes('diagnostics')
        );

        console.log("Grouped Data:", { healthCare, diagnostics });

        setGrouped({ healthCare, diagnostics });
      } catch (err) {
        console.error("Fetch categories failed:", err);
        toast.error("Failed to load service categories.");
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const toggleCheckbox = (id) => {
    const updated = formData.serviceType.includes(id)
      ? formData.serviceType.filter(v => v !== id)
      : [...formData.serviceType, id];

    const hasDiag = grouped.diagnostics.some(c => updated.includes(c.service_category_id));
    const hasNursing = grouped.healthCare.some(c =>
      c.service_category_name.toLowerCase().includes("nurs") &&
      updated.includes(c.service_category_id)
    );
    const hasTherapy = grouped.healthCare.some(c =>
      c.service_category_name.toLowerCase().includes("therap") &&
      updated.includes(c.service_category_id)
    );

    if (hasDiag && updated.length > 1) {
      toast.error("Diagnostics cannot be selected with other services.");
      return;
    }
    if (updated.length > 2) {
      toast.error("Only Nursing and Therapy can be selected together.");
      return;
    }
    if (updated.length === 2 && !(hasNursing && hasTherapy)) {
      toast.error("Only Nursing and Therapy can be selected together.");
      return;
    }

    setFormData(prev => ({ ...prev, serviceType: updated }));
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTermsToggle = () => {
    setFormData(prev => ({ ...prev, agreeToTerms: !prev.agreeToTerms }));
  };

  const validateForm = () => {
    const errors = {};
    const requiredFields = [
      "serviceType", "businessName", "email", "shopNumber",
      "streetName", "city", "state", "pincode", "phone"
    ];

    requiredFields.forEach(field => {
      const val = formData[field];
      if (Array.isArray(val)) {
        if (!val.length) errors[field] = true;
      } else if (!val?.trim()) {
        errors[field] = true;
      }
    });

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = true;
    }
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      errors.phone = true;
    }

    if (!formData.agreeToTerms) {
      errors.agreeToTerms = true;
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.info("Please fill all required fields correctly and agree to the terms.");
      return;
    }

    setIsLoading(true);
    try {
      const fcmToken = await getFCMToken();
      const payload = buildSignupPayload(formData, categories, fcmToken);
      await signUp(payload);
      setSignupData(formData);
      navigate("/setprofile");
    } catch (err) {
      console.error("Signup failed:", err);
      toast.error("Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      title: "Attract New Patients Daily",
      text: "Increase your visibility across Chennai. Our platform connects you with local residents actively seeking your specific homecare, therapy, or diagnostic services."
    },
    {
      title: "Simplify Your Scheduling",
      text: "Manage all your appointments with our intuitive calendar. Reduce no-shows with automated reminders and give your clients a professional booking experience."
    },
    {
      title: "Digitize Your Practice",
      text: "Move away from paperwork. Securely manage patient details, service history, and communication logs in one organized, professional dashboard accessible anytime."
    },
    {
      title: "Get Paid Faster",
      text: "Streamline your finances with easy invoicing and payment tracking. Our platform helps you manage your revenue, so you can focus on growing your business."
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-around bg-gradient-to-tr from-white via-white/90 to-[#B8C7F5] scroll-hide">
      <div className="w-full max-w-8xl mx-8 flex flex-col lg:flex-row gap-24 items-center justify-between p-2">
        {/* LEFT SECTION - New Content */}
        <div className="lg:w-1/2 w-full mb-10 lg:mb-0 min-h-[400px]">
          <img src={LOGO} alt="iCare Logo" className="h-20 w-auto mr-4 mb-4" />
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Partner with iCare and Transform Your Service</h2>
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index}>
                <h3 className="text-xl font-semibold mb-2 text-gray-700">{feature.title}</h3>
                <p className="text-md text-gray-600">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="lg:w-1/2 w-full bg-[#F9FAFB] border border-gray-200 rounded-2xl p-6">
          {isLoading ? (
            <div className="flex justify-center items-center h-[100px]">Loading...</div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h4 className="text-lg font-semibold text-center mb-4">Get Started with iCare</h4>

              {/* SERVICE CATEGORY CHECKBOXES */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Category <span className="text-red-500">*</span>
                </label>
                {categoriesLoading ? (
                  <div className="flex justify-center py-4">Loading categories...</div>
                ) : (
                  <div className="flex flex-col md:flex-row gap-4">
                    {/* Health Care Section */}
                    <fieldset className="border border-gray-300 rounded-md p-4 flex-1 min-w-[200px]">
                      <legend className="text-sm font-semibold mb-2">Health Care</legend>
                      {/* MODIFICATION START: Applied flex to this div */}
                      <div className="flex flex-row flex-wrap gap-x-4 gap-y-2">
                        {grouped.healthCare.length > 0 ? (
                          grouped.healthCare.map(cat => (
                            <label key={cat.service_category_id} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={formData.serviceType.includes(cat.service_category_id)}
                                onChange={() => toggleCheckbox(cat.service_category_id)}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                              />
                              <span className="text-sm text-gray-700">
                                {cat.service_category_name}
                              </span>
                            </label>
                          ))
                        ) : (
                          <p className="text-sm text-gray-500">No health care categories available</p>
                        )}
                      </div>
                      {/* MODIFICATION END */}
                    </fieldset>

                    {/* Diagnostics Section */}
                    <fieldset className="border border-gray-300 rounded-md p-4 flex-1 min-w-[200px]">
                      <legend className="text-sm font-semibold mb-2">Diagnostics</legend>
                      <div className="space-y-2"> {/* This still uses space-y-2 for vertical stacking as it seems intended for diagnostics */}
                        {grouped.diagnostics.length > 0 ? (
                          grouped.diagnostics.map(cat => (
                            <label key={cat.service_category_id} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={formData.serviceType.includes(cat.service_category_id)}
                                onChange={() => toggleCheckbox(cat.service_category_id)}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                              />
                              <span className="text-sm text-gray-700">{cat.service_category_name}</span>
                            </label>
                          ))
                        ) : (
                          <p className="text-sm text-gray-500">No diagnostics categories available</p>
                        )}
                      </div>
                    </fieldset>
                  </div>
                )}
                {formErrors.serviceType && (
                  <p className="text-sm text-red-600 mt-2">Please select at least one service</p>
                )}
              </div>

              {/* OTHER FIELDS */}
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <Input
                  label="Business Name"
                  placeholder="Business Name"
                  value={formData.businessName}
                  onChange={(e) => handleChange("businessName", e.target.value)}
                  error={formErrors.businessName}
                  required
                />
                <Input
                  label="Phone Number"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  error={formErrors.phone}
                  required
                />
              </div>
              <Input
                label="Email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                error={formErrors.email}
                required
              />
              <Input
                label="Shop / Flat Number"
                placeholder="Shop / Flat Number"
                value={formData.shopNumber}
                onChange={(e) => handleChange("shopNumber", e.target.value)}
                error={formErrors.shopNumber}
                required
              />
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <Input
                  label="Street Name"
                  placeholder="Street"
                  value={formData.streetName}
                  onChange={(e) => handleChange("streetName", e.target.value)}
                  error={formErrors.streetName}
                  required
                />
                <Input
                  label="City"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  error={formErrors.city}
                  required
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Input
                  label="State"
                  placeholder="State"
                  value={formData.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                  error={formErrors.state}
                  required
                />
                <Input
                  label="Pincode"
                  placeholder="Pincode"
                  value={formData.pincode}
                  onChange={(e) => handleChange("pincode", e.target.value)}
                  error={formErrors.pincode}
                  required
                />
              </div>

              {/* Terms of Service and Privacy Policy Checkbox */}
              <div className="mb-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={handleTermsToggle}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    By registering, I agree to the iCare{" "}
                    <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                      Privacy Policy
                    </a>.
                  </span>
                </label>
                {formErrors.agreeToTerms && (
                  <p className="text-sm text-red-600 mt-2">You must agree to the terms and privacy policy to register.</p>
                )}
              </div>

              <ButtonDark type="submit" className="w-full py-2">Register Now</ButtonDark>
              <div className="text-center mt-4 text-sm">
                Already have an account?{" "}
                <span className="text-primary cursor-pointer" onClick={() => navigate("/")}>
                  Sign In
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
