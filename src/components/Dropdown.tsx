import React, { useState, useRef } from 'react';
import { useOutsideClick } from '../hooks/useOutsideClick';
import 'tailwindcss/tailwind.css';

type DropdownProps = {
  label: string;
  options: string[];
  onSelect: (option: string) => void;
};

const Dropdown: React.FC<DropdownProps> = ({ label, options, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  useOutsideClick(dropdownRef, () => setIsOpen(false));

  const handleSelect = (option: string) => {
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label}
      >
        {label}
      </button>
      {isOpen && (
        <ul className="absolute bg-white border mt-1 w-full rounded shadow-md">
          {options.map((option, idx) => (
            <li
              key={idx}
              className="cursor-pointer px-4 py-2 hover:bg-gray-200"
              onClick={() => handleSelect(option)}
              role="option"
              aria-selected="false"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;