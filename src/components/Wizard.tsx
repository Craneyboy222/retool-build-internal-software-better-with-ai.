import React, { useState } from 'react';

interface WizardStep {
  title: string;
  content: React.ReactNode;
}

interface WizardProps {
  steps: WizardStep[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div>
      <h1>{steps[currentStep].title}</h1>
      <div>{steps[currentStep].content}</div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} disabled={currentStep === 0} className="btn">
          Previous
        </button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="btn">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
