import React from 'react';

export const InputField = ({
  label,
  value,
  onChange,
  name,
  type = 'text',
}) => {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={label}
      className="w-full px-4 py-2 bg-inputBoxBg border  rounded-xl placeholder:text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary transition-all"
    />
  );
};
