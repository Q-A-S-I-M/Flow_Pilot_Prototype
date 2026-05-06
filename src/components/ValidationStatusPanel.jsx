import React from 'react';
import StatusBadge from './StatusBadge';
import { FileSearch, Layers, ShieldCheck } from 'lucide-react';

const ValidationStatusPanel = ({ status }) => {
  const steps = [
    { id: 'format', label: 'File Format (CSV/XES)', icon: FileSearch },
    { id: 'size', label: 'File Size (Max 50MB)', icon: Layers },
    { id: 'columns', label: 'Mandatory Columns', icon: ShieldCheck }
  ];

  return (
    <div className="space-y-3">
      {steps.map((step) => (
        <div key={step.id} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:border-blue-100 transition-colors">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mr-3">
              <step.icon size={16} />
            </div>
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">{step.label}</span>
          </div>
          <StatusBadge status={status[step.id]} size="sm" />
        </div>
      ))}
    </div>
  );
};

export default ValidationStatusPanel;
