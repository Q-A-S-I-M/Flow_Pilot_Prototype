import React from 'react';

const ErrorAlert = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg flex items-center justify-between animate-in fade-in duration-200">
      <div className="flex items-center">
        <span className="mr-2 text-lg">⚠️</span>
        <span className="text-sm font-medium">{message}</span>
      </div>
      {onDismiss && (
        <button 
          onClick={onDismiss}
          className="text-red-400 hover:text-red-600 transition-colors p-1"
          aria-label="Dismiss error"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
