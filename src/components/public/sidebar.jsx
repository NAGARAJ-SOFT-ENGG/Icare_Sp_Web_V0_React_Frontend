// import React, { useState, useCallback, useContext, memo } from "react";
// import { useLocation, Link, useNavigate } from "react-router-dom";
// import { FaHome, FaFileInvoice, FaUsers, FaBox, FaBars, FaTimes, FaUser, FaRupeeSign } from "react-icons/fa";
// import { LOGO } from "@assets";
// import { SignInContext } from "@context"; // adjust path
// import { LogoutConfirmationModal } from "@components"; // adjust path

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [showLogoutModal, setShowLogoutModal] = useState(false);
//   const location = useLocation();
//   const { logout } = useContext(SignInContext);
//   const navigate = useNavigate();

//   const getActiveClass = useCallback(
//     (path) => (location.pathname === path ? "bg-secondaryLight font-menu" : "font-menu hover:bg-gray-100"),
//     [location.pathname]
//   );

//   const handleLogoutConfirm = () => {
//     logout();
//     setShowLogoutModal(false);
//     navigate("/");
//     setIsOpen(false);
//   };

//   return (
//     <>
//       {/* Mobile Header */}
//       <div className="md:hidden flex items-center p-4 bg-white shadow-md justify-between">
//         <img src={LOGO} alt="Logo" className="w-2/3" />
//         <button onClick={() => setIsOpen(!isOpen)}>
//           {isOpen ? <FaTimes size={30} /> : <FaBars size={24} />}
//         </button>
//       </div>

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 left-0 z-40 h-screen bg-white shadow-md p-5
//                     transform transition-transform duration-300
//                     ${isOpen ? "translate-x-0" : "-translate-x-full"}
//                     md:static md:translate-x-0
//                     flex flex-col justify-between
//                     w-4/5 sm:w-2/5 md:w-2/5 lg:w-1/6`}
//       >
//         <div className="h-screen flex flex-col justify-between">
//           {/* Top Section */}
//           <div>
//             <img src={LOGO} alt="Logo" className="w-2/3 md:block hidden" />
//             <nav className="mt-10 space-y-4">
//               <NavItem
//                 icon={<FaHome />}
//                 label="Dashboard"
//                 path="/dashboard"
//                 activeClass={getActiveClass("/dashboard")}
//               />
//               <NavItem
//                 icon={<FaBox />}
//                 label="Orders"
//                 path="/orders"
//                 activeClass={getActiveClass("/orders")}
//               />
//               <NavItem
//                 icon={<FaUsers />}
//                 label="Dc Services"
//                 path="/services"
//                 activeClass={getActiveClass("/services")}
//               />
//               <NavItem
//                 icon={<FaFileInvoice />}
//                 label="Invoices"
//                 path="/invoices"
//                 activeClass={getActiveClass("/invoices")}
//               />
//               <NavItem
//                 icon={<FaRupeeSign />}
//                 label="Packages"
//                 path="/packages"
//                 activeClass={getActiveClass("/packages")}
//               />
//                <NavItem
//                 icon={<FaUsers />}
//                 label="DC Packages"
//                 path="/dcpackages"
//                 activeClass={getActiveClass("/dcpackages")}
//               />
//               <NavItem
//                 icon={<FaUsers />}
//                 label="Employees"
//                 path="/employees"
//                 activeClass={getActiveClass("/employees")}
//               />
//                <NavItem
//                 icon={<FaUsers />}
//                 label="DC Employees"
//                 path="/dcemployees"
//                 activeClass={getActiveClass("/dcemployees")}
//               />
//             </nav>
//           </div>

//           {/* Bottom Section */}
//           <div className="font-menu mb-3">
//             <NavItem
//               icon={<FaUser />}
//               label="Logout"
//               onClick={() => setShowLogoutModal(true)}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Overlay for mobile */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
//           onClick={() => setIsOpen(false)}
//         />
//       )}

//       {/* Logout confirmation modal */}
//       <LogoutConfirmationModal
//         isOpen={showLogoutModal}
//         onConfirm={handleLogoutConfirm}
//         onCancel={() => setShowLogoutModal(false)}
//       />
//     </>
//   );
// };

// const NavItem = memo(({ icon, label, path, activeClass, onClick }) => {
//   if (onClick) {
//     return (
//       <button
//         onClick={onClick}
//         className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer w-full text-left ${activeClass || ""}`}
//         type="button"
//       >
//         {icon}
//         {label}
//       </button>
//     );
//   }

//   return (
//     <Link
//       to={path}
//       className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer ${activeClass}`}
//     >
//       {icon}
//       {label}
//     </Link>
//   );
// });


// export { Sidebar };


import React, { useState, useCallback, useContext, memo } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  FaHome, FaFileInvoice, FaUsers, FaBox,
  FaBars, FaTimes, FaUser, FaRupeeSign,
} from "react-icons/fa";
import { LOGO } from "@assets";
import { SignInContext } from "@context";
import { LogoutConfirmationModal } from "@components";
import { useRBAC } from "@hooks";
import { Roles } from "@constants";

const Sidebar = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const location = useLocation();
  const { logout } = useContext(SignInContext);
  const navigate = useNavigate();
  const { hasRole, hasAnyRole } = useRBAC();

  const getActiveClass = useCallback(
    (path) => (location.pathname === path ? "bg-secondaryLight font-menu" : "font-menu hover:bg-gray-100"),
    [location.pathname]
  );

  const handleLogoutConfirm = () => {
    logout();
    setShowLogoutModal(false);
    navigate("/");
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center p-4 bg-white shadow-md justify-between">
        <img src={LOGO} alt="Logo" className="w-2/3" />
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes size={30} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 z-40 h-screen bg-white shadow-md p-5
                    transform transition-transform duration-300
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    md:static md:translate-x-0
                    flex flex-col justify-between
                    w-4/5 sm:w-2/5 md:w-2/5 lg:w-1/6`}
      >
        <div className="h-screen flex flex-col justify-between">
          <div>
            <img src={LOGO} alt="Logo" className="w-2/3 md:block hidden" />
            <nav className="mt-10 space-y-4">
              <NavItem icon={<FaHome />} label="Dashboard" path="/dashboard" activeClass={getActiveClass("/dashboard")} />

              {/* Nursing or Therapy roles */}
              {hasAnyRole([Roles.NURSING_CARE, Roles.THERAPY]) && (
                <>
                  <NavItem icon={<FaBox />} label="Orders" path="/orders" activeClass={getActiveClass("/orders")} />
                  <NavItem icon={<FaRupeeSign />} label="Packages" path="/packages" activeClass={getActiveClass("/packages")} />
                  <NavItem icon={<FaUsers />} label="Employees" path="/employees" activeClass={getActiveClass("/employees")} />
                  {/* <NavItem icon={<FaFileInvoice />} label="Invoices" path="/invoices" activeClass={getActiveClass("/invoices")} /> */}
                  <NavItem icon={<FaFileInvoice />} label="Invoices" activeClass={getActiveClass("/invoices")} />
                </>
              )}

              {/* Diagnostic Centre roles only */}
              {hasRole(Roles.DIAGNOSTIC_CENTRE) && (
                <>
                  <NavItem icon={<FaBox />} label="Services" path="/services" activeClass={getActiveClass("/services")} />
                  <NavItem icon={<FaRupeeSign />} label="Packages" path="/dcpackages" activeClass={getActiveClass("/dcpackages")} />
                  <NavItem icon={<FaUsers />} label="Slots" path="/dcslots" activeClass={getActiveClass("/dcslots")} />
                  <NavItem icon={<FaUsers />} label="Employees" path="/dcemployees" activeClass={getActiveClass("/dcemployees")} />
                </>
              )}
            </nav>
          </div>

          {/* Logout Section */}
          <div className="font-menu mb-3">
            <NavItem icon={<FaUser />} label="Logout" onClick={() => setShowLogoutModal(true)} />
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <LogoutConfirmationModal
        isOpen={showLogoutModal}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutModal(false)}
      />
    </>
  );
});

const NavItem = memo(({ icon, label, path, activeClass, onClick }) => {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer w-full text-left ${activeClass || ""}`}
        type="button"
      >
        {icon}
        {label}
      </button>
    );
  }

  return (
    <Link
      to={path}
      className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer ${activeClass}`}
    >
      {icon}
      {label}
    </Link>
  );
});

export { Sidebar };
