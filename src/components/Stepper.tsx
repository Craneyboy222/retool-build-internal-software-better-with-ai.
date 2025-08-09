import React from 'react';

interface Step {
  label: string;
  isActive: boolean;
  isCompleted: boolean;
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className={`w-8 h-8 flex items-center justify-center rounded-full ${step.isActive ? 'bg-blue-500' : 'bg-gray-300'} ${step.isCompleted ? 'bg-green-500' : ''}`}>{index + 1}</div>
          {index !== steps.length - 1 && <div className="flex-1 h-1 bg-gray-300 mx-2"></div>}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
