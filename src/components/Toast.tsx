import React, { useEffect } from 'react';
import { AiOutlineCheckCircle } from 'react-icons/ai';
import { useTransition, animated } from 'react-spring';
import 'tailwindcss/tailwind.css';

type ToastProps = {
  message: string;
  duration?: number;
  onClose: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const transitions = useTransition(true, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
  });

  return transitions((props, item) =>
    item ? (
      <animated.div style={props} className="flex items-center p-4 mb-4 text-sm bg-gray-800 text-white rounded-lg shadow-md" role="alert" aria-live="assertive">
        <AiOutlineCheckCircle className="mr-3" />
        <span>{message}</span>
      </animated.div>
    ) : null
  );
};

export default Toast;
