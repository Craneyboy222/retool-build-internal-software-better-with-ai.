import React from 'react';
import 'tailwindcss/tailwind.css';

type IconProps = {
  name: string;
  size?: number;
};

const Icon: React.FC<IconProps> = ({ name, size = 24 }) => {
  return (
    <i
      className={`icon-${name}`}
      style={{ fontSize: size }}
      role="img"
      aria-label={name}
    />
  );
};

export default Icon;
