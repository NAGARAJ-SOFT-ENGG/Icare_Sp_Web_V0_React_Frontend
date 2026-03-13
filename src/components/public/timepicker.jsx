// components/TimePickerInput.jsx
import React from 'react';
import { TimePicker } from '@mantine/dates';

export const TimePickerInput = ({
  label,
  name,
  value,
  onChange,
  required = false,
  error,
  className = '',
}) => {
  return (
    <div className={`w-full ${className}`}>
      <label className="block text-sm text-gray-700 mb-1">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <TimePicker
        name={name}
        value={value || null} 
        onChange={(val) => onChange({ target: { name, value: val || '' } })}
        format="HH:mm"
        clearable={false}
        withSeconds={false}
        withinPortal
        popoverProps={{ withinPortal: true }}
        classNames={{
          input: `w-full border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md px-4 py-2`,
        }}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
};
