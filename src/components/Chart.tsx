import React from 'react';
import { Line } from 'react-chartjs-2';

interface ChartProps {
  data: any;
  options?: any;
}

const Chart: React.FC<ChartProps> = ({ data, options }) => {
  return (
    <div className="w-full h-64">
      <Line data={data} options={options} />
    </div>
  );
};

export default Chart;
