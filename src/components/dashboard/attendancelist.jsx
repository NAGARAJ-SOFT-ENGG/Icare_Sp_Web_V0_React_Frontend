// import React from "react";

// export const AttendanceList = ({ records = [] }) => {
//   return (
//     <div className="overflow-x-auto text-sm max-h-[24rem] overflow-y-auto">
//       <table className="min-w-full text-left border border-gray-200 rounded-lg overflow-hidden">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="px-4 py-2 font-medium text-gray-600">Patient Name</th>
//             <th className="px-4 py-2 font-medium text-gray-600">Provider</th>
//             <th className="px-4 py-2 font-medium text-gray-600">Service</th>
//             <th className="px-4 py-2 font-medium text-gray-600">Scheduled</th>
//             <th className="px-4 py-2 font-medium text-gray-600">Check-In</th>
//             <th className="px-4 py-2 font-medium text-gray-600">Check-Out</th>
//             <th className="px-4 py-2 font-medium text-gray-600">Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {records.length === 0 ? (
//             <tr>
//               <td colSpan="7" className="text-center py-6 text-gray-500">
//                 No activity available.
//               </td>
//             </tr>
//           ) : (
//             records.map((item, index) => (
//               <tr
//                 key={index}
//                 className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
//               >
//                 <td className="px-4 py-2">{item.patient}</td>
//                 <td className="px-4 py-2">{item.provider}</td>
//                 <td className="px-4 py-2">{item.service}</td>
//                 <td className="px-4 py-2">{item.scheduled}</td>
//                 <td className="px-4 py-2">{item.checkIn}</td>
//                 <td className="px-4 py-2">{item.checkOut}</td>
//                 <td
//                   className={`px-4 py-2 font-semibold ${
//                     item.status === "Completed"
//                       ? "text-green-600"
//                       : item.status === "In Progress"
//                       ? "text-blue-600"
//                       : "text-orange-600"
//                   }`}
//                 >
//                   {item.status}
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };


import React from "react";

/**
 * A generic table component for displaying activity/record logs.
 * @param {object} props - Component props.
 * @param {Array<object>} props.records - An array of data objects to display in the table.
 * @param {Array<object>} props.columns - An array of column definitions.
 * Each object should have { header: string, key: string, render?: function, className?: string }.
 */
export const ActivityLogTable = ({ records = [], columns = [] }) => {
  return (
    <div className="overflow-x-auto text-sm max-h-[24rem] overflow-y-auto">
      <table className="min-w-full text-left border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className="px-4 py-2 font-medium text-gray-600">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-6 text-gray-500">
                No activity available.
              </td>
            </tr>
          ) : (
            records.map((item, rowIndex) => (
              <tr
                key={rowIndex}
                className={rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                {columns.map((col, colIndex) => (
                  <td key={`${rowIndex}-${colIndex}`} className={`px-4 py-2 ${col.className || ""}`}>
                    {col.render ? col.render(item[col.key], item) : item[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};