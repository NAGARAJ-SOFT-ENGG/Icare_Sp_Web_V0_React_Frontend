// import React from "react";
// import Select from "react-select";

// export const DropdownSelect = ({
//   label,
//   name,
//   options,
//   value,
//   onChange,
//   isMulti = false,
//   error = false,
//   required = false,
// }) => {
//   // Normalize value: support both string[] or option[] (for isMulti)
//   const getValue = () => {
//     if (isMulti) {
//       // Handle both value = [string] or [option]
//       if (Array.isArray(value) && value.length > 0) {
//         if (typeof value[0] === "object") return value; // already full objects
//         return options.filter((opt) => value.includes(opt.value)); // map from raw values
//       }
//       return [];
//     } else {
//       // Handle value = string or option
//       if (typeof value === "object" && value !== null) return value;
//       return options.find((opt) => opt.value === value) || null;
//     }
//   };

//   const handleChange = (selected) => {
//     if (isMulti) {
//       const selectedValues = selected ? selected.map((opt) => opt.value) : [];
//       onChange(name, selectedValues); // return raw values
//     } else {
//       onChange(name, selected ? selected.value : ""); // return raw value
//     }
//   };

//   return (
//     <div className="space-y-1 w-full scroll-hide">
//       <label className="text-sm font-medium text-gray-700">
//         {label}
//         {required && <span className="text-red-500 ml-1">*</span>}
//       </label>
//       <div className="w-full scroll-hide">
//         <Select
//           name={name}
//           options={options}
//           isMulti={isMulti}
//           value={getValue()}
//           onChange={handleChange}
//           placeholder="Select"
//           classNamePrefix="react-select"
//           className={`w-full text-[14px] scroll-hide font-normal font-family-['Roboto'] bg-inputBoxBgColor focus:outline-none focus:ring-1 ${
//             error ? "ring-red-500" : "focus:ring-primary"
//           }`}
//           // styles={{
//           //   container: (provided) => ({
//           //     ...provided,
//           //     width: "100%",
//           //   }),
//           //   menu: (provided) => ({
//           //     ...provided,
//           //     zIndex: 999,
//           //   }),
//           // }}
//            menuPortalTarget={document.body} // ✅ Portal to document body
//   menuPosition="fixed" // ✅ Position dropdown relative to screen
//   styles={{
//     menuPortal: base => ({ ...base, zIndex: 99999 }), // ✅ Highest z-index
//   }}
//         />
//       </div>
//     </div>
//   );
// };

// @components/DropdownSelect.jsx
import React from "react";
import Select from "react-select";

export const DropdownSelect = ({
  label,
  name,
  options,
  value,
  onChange,
  isMulti = false,
  error = false,
  required = false,
  disabled = false, // <--- Add this prop to control interactivity
}) => {
  // Normalize value: support both string[] or option[] (for isMulti)
  const getValue = () => {
    if (isMulti) {
      // Handle both value = [string] or [option]
      if (Array.isArray(value) && value.length > 0) {
        if (typeof value[0] === "object") return value; // already full objects
        return options.filter((opt) => value.includes(opt.value)); // map from raw values
      }
      return [];
    } else {
      // Handle value = string or option
      if (typeof value === "object" && value !== null) return value;
      return options.find((opt) => opt.value === value) || null;
    }
  };

  const handleChange = (selected) => {
    if (isMulti) {
      const selectedValues = selected ? selected.map((opt) => opt.value) : [];
      onChange(name, selectedValues); // return raw values
    } else {
      onChange(name, selected ? selected.value : ""); // return raw value
    }
  };

  return (
    <div className="space-y-1 w-full scroll-hide">
      {label && ( // Only render label if it exists
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="w-full scroll-hide">
        <Select
          name={name}
          options={options}
          isMulti={isMulti}
          value={getValue()}
          onChange={handleChange}
          placeholder="Select"
          classNamePrefix="react-select"
          className={`w-full text-[14px] scroll-hide font-normal font-family-['Roboto'] bg-inputBoxBgColor focus:outline-none focus:ring-1 ${
            error ? "ring-red-500" : "focus:ring-primary"
          }`}
          isDisabled={disabled} // <--- Pass the disabled prop here
          menuPortalTarget={document.body} // ✅ Portal to document body
          menuPosition="fixed" // ✅ Position dropdown relative to screen
          styles={{
            // CRITICAL: This ensures the dropdown menu renders above other elements
            menuPortal: (base) => ({ ...base, zIndex: 99999 }), // ✅ Highest z-index
            // You can add other base styles if needed, but menuPortal is key for overlay issues
            container: (provided) => ({
              ...provided,
              width: "100%", // Ensures it takes full width of its parent container
            }),
          }}
        />
      </div>
    </div>
  );
};