import React from 'react';
import { AiOutlineExclamationCircle } from 'react-icons/ai';
import { useTransition, animated } from 'react-spring';
import 'tailwindcss/tailwind.css';

type AlertProps = {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
};

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  const transitions = useTransition(true, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
  });

  const typeStyles = {
    success: 'bg-green-100 text-green-700',
    error: 'bg-red-100 text-red-700',
    warning: 'bg-yellow-100 text-yellow-700',
    info: 'bg-blue-100 text-blue-700',
  };

  return transitions((props, item) =>
    item ? (
      <animated.div style={props} className={`flex items-center p-4 mb-4 text-sm rounded-lg ${typeStyles[type]}`} role="alert" aria-live="assertive">
        <AiOutlineExclamationCircle className="mr-3" />
        <span className="flex-1">{message}</span>
        <button onClick={onClose} className="ml-auto">
          Close
        </button>
      </animated.div>
    ) : null
  );
};

export default Alert;
