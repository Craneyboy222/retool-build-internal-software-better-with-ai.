import React from 'react';

interface MetricProps {
  label: string;
  value: number | string;
  delta: number;
}

const Metric: React.FC<MetricProps> = ({ label, value, delta }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg flex items-center">
      <div className="flex-grow">
        <div className="text-sm font-medium text-gray-500">{label}</div>
        <div className="text-2xl font-semibold text-gray-900">{value}</div>
      </div>
      <div className={`text-sm font-medium ${delta >= 0 ? 'text-green-500' : 'text-red-500'}`}>
        {delta >= 0 ? '+' : ''}{delta}%
      </div>
    </div>
  );
};

export default Metric;
