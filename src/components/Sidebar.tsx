import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside aria-label="Sidebar" className="bg-gray-200 w-64 p-4">
      <ul>
        <li><a href="#" className="block py-2">Item 1</a></li>
        <li><a href="#" className="block py-2">Item 2</a></li>
        <li><a href="#" className="block py-2">Item 3</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
