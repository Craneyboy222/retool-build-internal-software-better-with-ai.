import React from 'react';
import { ResponsivePie } from '@nivo/pie';
import { ChartProps } from './types';
import { Spinner } from '../Spinner';
import { ErrorBoundary } from '../ErrorBoundary';

export const PieChart: React.FC<ChartProps> = ({ data, isLoading, error }) => {
  if (isLoading) return <Spinner aria-label="Loading pie chart..." />;
  if (error) return <div role="alert">Error loading chart: {error.message}</div>;

  return (
    <ErrorBoundary>
      <ResponsivePie
        data={data}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.5}
        padAngle={0.7}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        borderWidth={1}
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor="#333333"
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        ariaLabel="Pie chart displaying data overview"
        role="img"
      />
    </ErrorBoundary>
  );
};