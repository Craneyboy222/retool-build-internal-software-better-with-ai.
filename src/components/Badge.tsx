import React from 'react';
import 'tailwindcss/tailwind.css';

type BadgeProps = {
  text: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
};

const Badge: React.FC<BadgeProps> = ({ text, variant = 'primary' }) => {
  const badgeClass = `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-${variant}-100 text-${variant}-800`;

  return <span className={badgeClass} aria-label={`Badge: ${text}`}>{text}</span>;
};

export default Badge;