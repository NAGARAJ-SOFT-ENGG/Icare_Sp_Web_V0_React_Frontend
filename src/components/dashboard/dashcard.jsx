// import { GiFootprint } from "react-icons/gi";

// export const StatCard = ({ number, label }) => {
//   return (
//    <div className="bg-white shadow rounded-lg p-6 flex items-center min-w-[180px] max-w-[220px] w-[90%] sm:w-auto h-24 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
//      <div className="bg-primary w-10 h-10 flex items-center justify-center rounded-full mr-4">
//   <GiFootprint className="text-white text-xl" />
// </div>
//       <div>
//         <div className="text-textPrimary font-extrabold">{number}</div>
//         <div className="text-textSecondary text-xs ">{label}</div>
//       </div>
//     </div>
//   );
// }

import React from "react";

/**
 * Reusable Dashboard Card Component.
 * @param {object} props - Component props.
 * @param {string} props.title - The title of the card.
 * @param {React.ReactNode} props.children - The content to be displayed inside the card.
 * @param {string} [props.buttonText] - The text for the action button. If not provided, button is not rendered.
 * @param {function} [props.onButtonClick] - The function to call when the button is clicked.
 * @param {string} [props.buttonColor="bg-blue-500"] - Tailwind CSS class for button background color.
 * @param {string} [props.buttonTextColor="text-white"] - Tailwind CSS class for button text color.
 * @param {string} [props.buttonHoverColor="hover:bg-blue-600"] - Tailwind CSS class for button hover background color.
 */
export const DashboardCard = ({
  title,
  children,
  buttonText,
  onButtonClick,
  buttonColor = "bg-blue-500",
  buttonTextColor = "text-white",
  buttonHoverColor = "hover:bg-blue-600"
}) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="flex-grow">{children}</div> {/* Ensures content fills space */}
      {buttonText && onButtonClick && (
        <button
          className={`w-full mt-4 py-2 rounded-md transition duration-200 ${buttonColor} ${buttonTextColor} ${buttonHoverColor}`}
          onClick={onButtonClick}
        >
          {buttonText}
        </button>
      )}
    </div>
  );
};