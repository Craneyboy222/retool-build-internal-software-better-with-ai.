import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const Loading: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen" role="status" aria-label="Loading">
    <AiOutlineLoading3Quarters className="animate-spin text-xl text-blue-600" />
    <span className="ml-2 text-blue-600">Loading...</span>
  </div>
);

export default Loading;
