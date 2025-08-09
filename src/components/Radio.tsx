import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center">
      <input type="radio" {...props} className="form-radio h-4 w-4 text-blue-600 transition duration-150 ease-in-out" />
      <label htmlFor={props.id} className="ml-2 block text-sm leading-5 text-gray-900">{label}</label>
    </div>
  );
};

export default Radio;
