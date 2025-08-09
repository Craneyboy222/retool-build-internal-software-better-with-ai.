import React from 'react';
import 'tailwindcss/tailwind.css';

type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
};

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      className={`$ {
        orientation === 'horizontal' ? 'w-full h-px bg-gray-300' : 'h-full w-px bg-gray-300'
      }`}
      role="separator"
      aria-orientation={orientation}
    />
  );
};

export default Divider;
