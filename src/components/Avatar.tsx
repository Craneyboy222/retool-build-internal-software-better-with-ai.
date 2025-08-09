import React from 'react';
import 'tailwindcss/tailwind.css';

type AvatarProps = {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
};

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium' }) => {
  const sizeClass = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }[size];

  return <img src={src} alt={alt} className={`rounded-full ${sizeClass}`} aria-label={`Avatar for ${alt}`} />;
};

export default Avatar;