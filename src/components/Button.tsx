import React from 'react';

type ButtonProps = {
  onClick: () => void;
  label: string;
  disabled?: boolean;
};

const Button: React.FC<ButtonProps> = ({ onClick, label, disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 text-white ${disabled ? 'bg-gray-400' : 'bg-blue-600'} rounded shadow`}
      aria-disabled={disabled}
    >
      {label}
    </button>
  );
};

export default Button;
