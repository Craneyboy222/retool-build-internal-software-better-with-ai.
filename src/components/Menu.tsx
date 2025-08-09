import React, { useState } from 'react';
import { MenuIcon } from '@heroicons/react/solid';
import 'tailwindcss/tailwind.css';

type MenuItem = {
  label: string;
  href: string;
};

type MenuProps = {
  items: MenuItem[];
};

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        className="text-gray-700"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Menu"
      >
        <MenuIcon className="w-6 h-6" />
      </button>
      {isOpen && (
        <ul className="absolute right-0 bg-white shadow-lg rounded mt-2 w-48">
          {items.map((item, idx) => (
            <li key={idx} className="border-b last:border-b-0">
              <a href={item.href} className="block px-4 py-2 hover:bg-gray-100" aria-label={`Menu item ${item.label}`}>{item.label}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Menu;