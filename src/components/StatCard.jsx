import React from 'react';

const StatCard = ({ label, value, icon: Icon, delta, deltaColor }) => {
  return (
    <div className="card p-6 flex items-start justify-between group hover:border-blue-200 transition-colors">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
        <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
        {delta && (
          <div className={`inline-flex items-center px-2 py-0.5 rounded-md mt-3 text-xs font-bold ${
            deltaColor === 'green' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}>
            {delta}
          </div>
        )}
      </div>
      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
        {typeof Icon === 'string' ? <span className="text-2xl">{Icon}</span> : <Icon size={24} />}
      </div>
    </div>
  );
};

export default StatCard;
