import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation" className="bg-gray-100 p-4">
      <ul className="flex space-x-4">
        <li><NavLink to="/dashboard" activeClassName="text-blue-600">Dashboard</NavLink></li>
        <li><NavLink to="/tools" activeClassName="text-blue-600">Tools</NavLink></li>
        <li><NavLink to="/settings" activeClassName="text-blue-600">Settings</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;
