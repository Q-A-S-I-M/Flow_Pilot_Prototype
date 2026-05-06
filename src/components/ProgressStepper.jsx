import React from 'react';

const ProgressStepper = ({ currentStep }) => {
  const steps = [
    { label: 'File Upload' },
    { label: 'Column Analysis' },
    { label: 'Process Discovery' },
    { label: 'Finalizing Model' }
  ];

  return (
    <div className="card p-8 bg-slate-50 border-slate-100 shadow-inner">
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8 text-center">Processing Pipeline</h4>
      <div className="flex items-center justify-between relative px-4">
        {/* Connection Line */}
        <div className="absolute top-4 left-0 w-full h-0.5 bg-slate-200 -z-10 mx-8"></div>
        <div 
          className="absolute top-4 left-0 h-0.5 bg-blue-600 transition-all duration-700 -z-10 mx-8"
          style={{ width: `${(Math.max(0, currentStep - 1) / (steps.length - 1)) * 80}%` }}
        ></div>

        {steps.map((step, index) => {
          const stepNum = index + 1;
          const isActive = currentStep === stepNum;
          const isCompleted = currentStep > stepNum;

          return (
            <div key={index} className="flex flex-col items-center flex-1">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110' :
                isCompleted ? 'bg-green-500 text-white' :
                'bg-white border border-slate-200 text-slate-400'
              }`}>
                {isCompleted ? '✓' : stepNum}
              </div>
              <span className={`text-[10px] mt-4 font-bold text-center px-1 uppercase tracking-tighter ${
                isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-slate-400'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressStepper;
