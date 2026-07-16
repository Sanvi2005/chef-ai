import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

export default function StepChecklist({ steps }) {
  // Store completed steps by their index/stepNumber
  const [completedSteps, setCompletedSteps] = useState({});

  // Reset checked steps whenever the steps change (i.e. a new recipe is generated)
  useEffect(() => {
    setCompletedSteps({});
  }, [steps]);

  const toggleStep = (stepNumber) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-800">Instructions</h3>
      
      <div className="space-y-3">
        {steps.map((step) => {
          const isCompleted = !!completedSteps[step.stepNumber];
          
          return (
            <div
              key={step.stepNumber}
              onClick={() => toggleStep(step.stepNumber)}
              className={`flex items-start space-x-3.5 p-4 rounded-xl border transition-all duration-200 cursor-pointer select-none ${
                isCompleted
                  ? 'bg-slate-50/70 border-slate-100'
                  : 'bg-white border-slate-200/60 shadow-sm hover:border-slate-300'
              }`}
            >
              {/* Checkbox Icon Indicator */}
              <div
                className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                  isCompleted
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-slate-300 bg-white group-hover:border-slate-400'
                }`}
              >
                {isCompleted && <Check className="h-3 w-3 stroke-[3]" />}
              </div>

              {/* Step content */}
              <div className="flex-1 space-y-1">
                <span
                  className={`text-xs font-semibold tracking-wider uppercase ${
                    isCompleted ? 'text-slate-400' : 'text-slate-400'
                  }`}
                >
                  Step {step.stepNumber}
                </span>
                <p
                  className={`text-sm leading-relaxed transition-all duration-200 ${
                    isCompleted
                      ? 'text-slate-400 line-through decoration-slate-300/80'
                      : 'text-slate-700 font-medium'
                  }`}
                >
                  {step.instruction}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
