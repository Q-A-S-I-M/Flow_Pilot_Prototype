import React from 'react';

const AccuracyBadge = ({ score }) => {
  const percentage = (score * 100).toFixed(1);
  let colorClass = 'bg-red-100 text-red-700';

  if (score >= 0.85) {
    colorClass = 'bg-green-100 text-green-700';
  } else if (score >= 0.70) {
    colorClass = 'bg-amber-100 text-amber-700';
  }

  return (
    <div className={`px-3 py-1 rounded-full text-xs font-bold ${colorClass}`}>
      Accuracy: {percentage}%
    </div>
  );
};

export default AccuracyBadge;
