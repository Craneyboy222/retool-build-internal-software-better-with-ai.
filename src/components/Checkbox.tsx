import React, { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center">
      <input type="checkbox" {...props} className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out" />
      <label htmlFor={props.id} className="ml-2 block text-sm leading-5 text-gray-900">{label}</label>
    </div>
  );
};

export default Checkbox;
