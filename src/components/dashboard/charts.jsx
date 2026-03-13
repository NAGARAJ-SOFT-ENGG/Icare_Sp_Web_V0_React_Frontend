// import React from 'react';
// import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

// /**
//  * MiniDonutChart component for displaying data in a donut chart format.
//  * @param {object} props - Component props.
//  * @param {Array<object>} props.data - Array of data objects, each with 'name' and 'value' properties.
//  * @param {Array<string>} [props.colors=['#9ca3af']] - Array of hex color strings for the chart slices.
//  */
// export const MiniDonutChart = ({ data, colors = ['#9ca3af'] }) => {
//   const hasData = data.some(item => item.value > 0);

//   // Use placeholder data if all values are 0
//   const chartData = hasData ? data : [{ name: 'No Data', value: 1 }];
//   const chartColors = hasData ? colors : ['#e5e7eb']; // Tailwind gray-200 for fallback

//   return (
//     <ResponsiveContainer width="100%" height={100}>
//       <PieChart>
//         <Pie
//           data={chartData}
//           dataKey="value"
//           nameKey="name"
//           cx="50%"
//           cy="50%"
//           outerRadius={50}
//           innerRadius={30}
//           labelLine={false}
//         >
//           {chartData.map((entry, index) => (
//             <Cell 
//               key={`cell-${index}`} 
//               fill={chartColors[index % chartColors.length]}
//               stroke="#fff"
//               strokeWidth={2}
//             />
//           ))}
//         </Pie>
//         {hasData && <Tooltip />} {/* Show tooltip only if there's actual data */}
//       </PieChart>
//     </ResponsiveContainer>
//   );
// };


// /**
//  * MiniBarChart component for displaying data in a bar chart format.
//  * @param {object} props - Component props.
//  * @param {Array<object>} props.data - Array of data objects, each with 'name' and 'value' properties.
//  * @param {string} [props.barColor="#8884d8"] - Hex color string for the bars.
//  */
// export const MiniBarChart = ({ data, barColor = "#8884d8" }) => {
//   // Calculate max value for Y-axis domain, ensuring it's at least 1 to avoid division by zero
//   const maxValue = Math.max(...data.map(item => item.value), 1); 
  
//   return (
//     <ResponsiveContainer width="100%" height={80}>
//       <BarChart 
//         data={data}
//         margin={{ top: 5, right: 5, left: 5, bottom: 5 }} // Chart margins
//       >
//         <CartesianGrid strokeDasharray="3 3" vertical={false} /> {/* Grid lines */}
//         <XAxis 
//           dataKey="name" 
//           tick={{ fontSize: 12 }} // Font size for X-axis ticks
//           axisLine={false} // Hide X-axis line
//           tickLine={false} // Hide X-axis tick lines
//         />
//         <YAxis 
//           domain={[0, maxValue]} // Y-axis domain
//           hide // Hide Y-axis
//         />
//         <Bar 
//           dataKey="value" 
//           fill={barColor} // Bar color
//           radius={[4, 4, 0, 0]} // Rounded top corners for bars
//           minPointSize={5} // Minimum height for small bars
//           animationDuration={1500} // Animation duration for bars
//         >
//           {data.map((entry, index) => (
//             <Cell 
//               key={`cell-${index}`} 
//               // Fill color based on data presence or a default gray
//               fill={entry.value > 0 ? barColor : '#e5e7eb'}
//             />
//           ))}
//         </Bar>
//         <Tooltip /> {/* Tooltip for displaying bar details on hover */}
//       </BarChart>
//     </ResponsiveContainer>
//   );
// };

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

/**
 * MiniDonutChart component for displaying data in a donut chart format.
 * @param {object} props - Component props.
 * @param {Array<object>} props.data - Array of data objects, each with 'name' and 'value' properties.
 * @param {Array<string>} [props.colors=['#9ca3af']] - Array of hex color strings for the chart slices.
 */
export const MiniDonutChart = ({ data, colors = ['#9ca3af'] }) => {
  // Filter out items with value 0 unless all values are 0
  const filteredData = data.filter(item => item.value > 0);
  const hasData = filteredData.length > 0;

  // If no data, display a single "No Data" slice
  const chartData = hasData ? filteredData : [{ name: 'No Data', value: 1 }];
  const chartColors = hasData ? colors : ['#e5e7eb']; // Use a light gray for "No Data"

  return (
    <ResponsiveContainer width="100%" height={100}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={50}
          innerRadius={30}
          labelLine={false}
          isAnimationActive={false} // Disable animation for simplicity in mini charts
        >
          {chartData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={chartColors[index % chartColors.length]}
              stroke="#fff"
              strokeWidth={2}
            />
          ))}
        </Pie>
        {hasData && <Tooltip />} {/* Show tooltip only if there's actual data */}
      </PieChart>
    </ResponsiveContainer>
  );
};


/**
 * MiniBarChart component for displaying data in a bar chart format.
 * @param {object} props - Component props.
 * @param {Array<object>} props.data - Array of data objects, each with 'name' and 'value' properties.
 * @param {string} [props.barColor="#8884d8"] - Hex color string for the bars.
 */
export const MiniBarChart = ({ data, barColor = "#8884d8" }) => {
  // Ensure data has at least some default structure to prevent errors
  const processedData = data && data.length > 0 ? data : [
    { name: 'Mon', value: 0 }, { name: 'Tue', value: 0 }, { name: 'Wed', value: 0 },
    { name: 'Thu', value: 0 }, { name: 'Fri', value: 0 }
  ];

  // Calculate max value for Y-axis domain, ensuring it's at least 1 to avoid division by zero
  const maxValue = Math.max(...processedData.map(item => item.value), 1);

  return (
    <ResponsiveContainer width="100%" height={80}>
      <BarChart
        data={processedData}
        margin={{ top: 5, right: 5, left: 5, bottom: 5 }} // Chart margins
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} /> {/* Grid lines */}
        <XAxis
          dataKey="name"
          tick={{ fontSize: 12 }} // Font size for X-axis ticks
          axisLine={false} // Hide X-axis line
          tickLine={false} // Hide X-axis tick lines
        />
        <YAxis
          domain={[0, maxValue]} // Y-axis domain
          hide // Hide Y-axis
        />
        <Bar
          dataKey="value"
          fill={barColor} // Bar color
          radius={[4, 4, 0, 0]} // Rounded top corners for bars
          minPointSize={1} // Minimum height for small bars
          animationDuration={1500} // Animation duration for bars
        >
          {processedData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              // Fill color based on data presence or a default gray
              fill={entry.value > 0 ? barColor : '#e5e7eb'}
            />
          ))}
        </Bar>
        <Tooltip /> {/* Tooltip for displaying bar details on hover */}
      </BarChart>
    </ResponsiveContainer>
  );
};