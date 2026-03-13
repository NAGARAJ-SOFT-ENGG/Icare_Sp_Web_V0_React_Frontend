// import React, { useState, useContext } from "react";
// import { Input, ButtonDark } from "@components";
// import { LOGO } from "@assets";
// import { useNavigate } from "react-router-dom";
// import { buildSignInPayload } from "@models";
// import { signIn as signInService } from "@services";
// import { toast } from "react-toastify";
// import { SignInContext } from "@context"; // ensure this path is correct

// export const SignInPage = () => {
//   const navigate = useNavigate();
//   const { signIn } = useContext(SignInContext);

//   const [formData, setFormData] = useState({
//     mobile: "",
//     mpin: "",
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (key, value) => {
//     setFormData((prev) => ({ ...prev, [key]: value }));
//     setErrors((prev) => ({ ...prev, [key]: "" }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     // const mobileRegex = /^[6-9]\d{9}$/;
//     const mobileRegex = /^\d{10}$/;
//     const otpRegex = /^\d{4,6}$/;

//     if (!formData.mobile?.trim()) {
//       newErrors.mobile = "Mobile number is required";
//     } else if (!mobileRegex.test(formData.mobile)) {
//       newErrors.mobile = "Enter a valid 10-digit mobile number";
//     }

//     if (!formData.mpin?.trim()) {
//       newErrors.mpin = "OTP is required";
//     } else if (!otpRegex.test(formData.mpin)) {
//       newErrors.mpin = "OTP must be 4–6 digits";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) {
//       toast.info("Please fix form errors before submitting");
//       return;
//     }

//     try {
//       const payload = buildSignInPayload(formData);
//       const res = await signInService(payload);

//       signIn(res);
//       // toast.success("Signed in successfully!");
//       navigate("/dashboard");
//     } catch (err) {
//       console.error("Login failed:", err);
//       toast.error("Invalid mobile or OTP");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-white via-white/90 to-[#B8C7F5]">
//       <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between p-6 sm:p-10">
//         {/* Left Side */}
//         <div className="lg:w-1/2 w-full mb-10 lg:mb-0 min-h-[500px]">
//           <div className="flex items-center gap-2 mb-4">
//             <img src={LOGO} alt="iCare Logo" className="h-20 w-50 mr-4" />
//           </div>
//           <p className="text-lg text-textPrimary font-medium mb-8">
//             Start your Business with iCare
//           </p>
//           {[1, 2, 3, 4].map((_, i) => (
//             <div key={i} className="mb-8">
//               <h3 className="text-md font-semibold text-textPrimary mb-1">
//                 Add unlimited Services
//               </h3>
//               <p className="text-sm text-gray-500">
//                 You can add as many services as you need. This platform allows
//                 for a limitless number of service additions.
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Right Side */}
//         <div className="lg:w-1/2 w-full bg-[#F9FAFB] border border-gray-200 rounded-2xl p-6 sm:p-10">
//           <form onSubmit={handleSubmit}>
//             <Input
//               label="Mobile Number"
//               placeholder="Mobile Number"
//               className="mb-2"
//               value={formData.mobile}
//               onChange={(e) => handleChange("mobile", e.target.value)}
//               error={errors.mobile}
//             />

//             <Input
//               label="OTP"
//               placeholder="Enter OTP"
//               type="password"
//               className="mb-2"
//               value={formData.mpin}
//               onChange={(e) => handleChange("mpin", e.target.value)}
//               error={errors.mpin}
//             />

//             <ButtonDark type="submit" className="w-full py-2 mt-2">
//               Sign In
//             </ButtonDark>

//             <div className="flex items-center my-4">
//               <div className="flex-grow h-px bg-gray-200" />
//               <span className="px-2 text-sm text-gray-400">or</span>
//               <div className="flex-grow h-px bg-gray-200" />
//             </div>

//             <p className="text-sm text-center text-gray-600">
//               Don’t have an account?
//               <span
//                 onClick={() => navigate("/signup")}
//                 className="text-primary ml-1 cursor-pointer"
//               >
//                 Register Now
//               </span>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

import React, { useState, useContext } from "react";
import { Input, ButtonDark, ICSpinner } from "@components";
import { LOGO } from "@assets";
import { useNavigate } from "react-router-dom";
import { buildSignInPayload } from "@models";
import { signIn as signInService } from "@services";
import { toast } from "react-toastify";
import { SignInContext } from "@context";
import { getFCMToken } from "@notifications"; // Import the new function

export const SignInPage = () => {
  const navigate = useNavigate();
  const { signIn } = useContext(SignInContext);

  const [formData, setFormData] = useState({
    mobile: "",
    mpin: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false); // NEW

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    const mobileRegex = /^\d{10}$/;
    const otpRegex = /^\d{4,6}$/;

    if (!formData.mobile?.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!mobileRegex.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (!formData.mpin?.trim()) {
      newErrors.mpin = "OTP is required";
    } else if (!otpRegex.test(formData.mpin)) {
      newErrors.mpin = "OTP must be 4–6 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.info("Please fix form errors before submitting");
      return;
    }

    setIsLoading(true); // START LOADING
    try {
      const fcmToken = await getFCMToken();
      const payload = buildSignInPayload({ ...formData, fcmToken });
      const res = await signInService(payload);

      signIn(res);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      toast.error("Invalid mobile or OTP");
    } finally {
      setIsLoading(false); // STOP LOADING
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-white via-white/90 to-[#B8C7F5]">
      <div className="w-full max-w-7xl mx-auto flex  flex-col lg:flex-row gap-24 items-center justify-between sm:p-2">

        {/* Left Side */}
        <div className="lg:w-1/2 w-full mb-10 lg:mb-0 min-h-[500px]">
          <div className="flex items-center gap-2 mb-4">
            <img src={LOGO} alt="iCare Logo" className="h-20 w-50 mr-4" />
          </div>
          <p className="text-lg text-textPrimary font-medium mb-8">
            Start your Business with iCare
          </p>
         <div className="mb-8">
  <h3 className="text-md font-semibold text-textPrimary mb-1">
    Attract New Patients Daily
  </h3>
  <p className="text-sm text-gray-500">
    Increase your visibility across Chennai. Our platform connects you with local residents
    actively seeking your specific homecare, therapy, or diagnostic services.
  </p>
</div>

<div className="mb-8">
  <h3 className="text-md font-semibold text-textPrimary mb-1">
    Simplify Your Scheduling
  </h3>
  <p className="text-sm text-gray-500">
    Manage all your appointments with our intuitive calendar. Reduce no-shows with
    automated reminders and give your clients a professional booking experience.
  </p>
</div>

<div className="mb-8">
  <h3 className="text-md font-semibold text-textPrimary mb-1">
    Digitize Your Practice
  </h3>
  <p className="text-sm text-gray-500">
    Move away from paperwork. Securely manage patient details, service history, and
    communication logs in one organized, professional dashboard accessible anytime.
  </p>
</div>

<div className="mb-8">
  <h3 className="text-md font-semibold text-textPrimary mb-1">
    Get Paid Faster
  </h3>
  <p className="text-sm text-gray-500">
    Streamline your finances with easy invoicing and payment tracking. Our platform helps
    you manage your revenue, so you can focus on growing your business.
  </p>
</div>

        </div>

        {/* Right Side */}
        <div className="lg:w-1/2 w-full bg-[#F9FAFB] border border-gray-200 rounded-2xl p-6 sm:p-10">
          {isLoading ? (
            <div className="flex justify-center items-center h-[200px]">
              <ICSpinner />
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <Input
                label="Mobile Number"
                placeholder="Mobile Number"
                className="mb-2"
                value={formData.mobile}
                onChange={(e) => handleChange("mobile", e.target.value)}
                error={errors.mobile}
              />

              <Input
                label="OTP"
                placeholder="Enter OTP"
                type="password"
                className="mb-2"
                value={formData.mpin}
                onChange={(e) => handleChange("mpin", e.target.value)}
                error={errors.mpin}
              />

              <ButtonDark type="submit" className="w-full py-2 mt-2">
                Sign In
              </ButtonDark>

              <div className="flex items-center my-4">
                <div className="flex-grow h-px bg-gray-200" />
                <span className="px-2 text-sm text-gray-400">or</span>
                <div className="flex-grow h-px bg-gray-200" />
              </div>

              <p className="text-sm text-center text-gray-600">
                Don’t have an account?
                <span
                  onClick={() => navigate("/signup")}
                  className="text-primary ml-1 cursor-pointer"
                >
                  Register Now
                </span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
