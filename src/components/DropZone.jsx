import React from 'react';
import { UploadCloud } from 'lucide-react';

const DropZone = ({ onFileSelect }) => {
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  return (
    <div 
      className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer h-[360px] flex flex-col items-center justify-center group"
      onClick={() => document.getElementById('file-upload').click()}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input 
        id="file-upload" 
        type="file" 
        className="hidden" 
        accept=".csv,.xes" 
        onChange={(e) => e.target.files[0] && onFileSelect(e.target.files[0])} 
      />
      <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
        <UploadCloud size={40} strokeWidth={1.5} />
      </div>
      <p className="text-slate-700 font-bold text-lg tracking-tight">Drop event log here</p>
      <p className="text-slate-400 text-sm mt-2 font-medium">Supports CSV and XES formats up to 50MB</p>
      <div className="mt-8 px-6 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-500 uppercase tracking-wider group-hover:border-blue-200 group-hover:text-blue-600 transition-colors">
        Browse Files
      </div>
    </div>
  );
};

export default DropZone;
