import React from 'react';
import { ResponsiveAreaBump } from '@nivo/bump';
import { ChartProps } from './types';
import { Spinner } from '../Spinner';
import { ErrorBoundary } from '../ErrorBoundary';

export const AreaChart: React.FC<ChartProps> = ({ data, isLoading, error }) => {
  if (isLoading) return <Spinner aria-label="Loading area chart..." />;
  if (error) return <div role="alert">Error loading chart: {error.message}</div>;

  return (
    <ErrorBoundary>
      <ResponsiveAreaBump
        data={data}
        margin={{ top: 40, right: 100, bottom: 40, left: 60 }}
        spacing={8}
        colors={{ scheme: 'nivo' }}
        blendMode="multiply"
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        ariaLabel="Area chart showing trends over time"
        role="img"
      />
    </ErrorBoundary>
  );
};