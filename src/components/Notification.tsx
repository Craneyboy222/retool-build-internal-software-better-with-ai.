import React from 'react';
import 'tailwindcss/tailwind.css';

type NotificationProps = {
  title: string;
  message: string;
  onClose: () => void;
};

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div className="flex items-start p-4 mb-4 bg-white border rounded-lg shadow-sm">
      <div className="flex-1">
        <h4 className="font-bold text-lg">{title}</h4>
        <p className="text-sm text-gray-600">{message}</p>
      </div>
      <button onClick={onClose} className="ml-4 text-gray-500 hover:text-gray-700">
        Close
      </button>
    </div>
  );
};

export default Notification;
