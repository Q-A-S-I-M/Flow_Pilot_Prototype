import React from 'react';
import { FileText, X } from 'lucide-react';

const FilePreviewCard = ({ file, onRemove }) => {
  const isCsv = file.name.toLowerCase().endsWith('.csv');
  
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center text-white font-bold ${isCsv ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
          <FileText size={18} />
          <span className="text-[8px] uppercase tracking-tighter mt-0.5">{isCsv ? 'CSV' : 'XES'}</span>
        </div>
        <div>
          <p className="font-bold text-slate-800 truncate max-w-[240px] text-sm">{file.name}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
      </div>
      <button 
        onClick={onRemove} 
        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        title="Remove file"
      >
        <X size={20} />
      </button>
    </div>
  );
};

export default FilePreviewCard;
