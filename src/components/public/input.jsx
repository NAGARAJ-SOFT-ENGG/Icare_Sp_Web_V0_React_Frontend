// components/Input.jsx (or wherever your Input component is)

export const Input = ({
  label,
  type = "text",
  placeholder,
  required,
  error,
  className = "",
  value,
  ...props
}) => {
  const ringColor = error ? "ring-red-500" : "focus:ring-primary";
  const borderColor = error ? "border-red-500" : "border-gray-300";

  // --- ADD THIS DEBUGGING BLOCK ---
  if (type === "date") {
    console.log(`Input component: label="${label}", type="${type}", value="${value}"`);
  }
  // -------------------------------

  return (
    <div className={`w-full ${className}`}>
      <label className="block text-sm text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className={`w-full px-4 py-2 text-sm font-normal bg-white border ${borderColor} rounded-md focus:outline-none focus:ring-1 ${ringColor} transition-colors font-['Roboto']`}
        value={value} // Ensure value is passed
        {...props}
      />
      {error && ( // Add error display if not already there, for completeness
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
};