import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/solid';
import 'tailwindcss/tailwind.css';

type BreadcrumbProps = {
  items: { label: string; href: string }[];
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center">
            <a href={item.href} className="text-blue-600 hover:underline" aria-label={`Breadcrumb link to ${item.label}`}>
              {item.label}
            </a>
            {idx < items.length - 1 && <ChevronRightIcon className="w-5 h-5 text-gray-400 mx-2" />}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;