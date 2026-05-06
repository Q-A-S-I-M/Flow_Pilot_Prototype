import React from 'react';
import { Info, FileCode, Columns, BookOpen } from 'lucide-react';

const UploadGuidancePanel = () => {
  return (
    <div className="card p-8 bg-slate-50 border-slate-200 sticky top-6 shadow-sm">
      <h3 className="font-bold text-slate-900 mb-8 flex items-center">
        <Info size={18} className="text-blue-600 mr-2.5" />
        Upload Requirements
      </h3>
      
      <section className="mb-8">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
          <FileCode size={14} className="mr-2" />
          Supported Formats
        </h4>
        <div className="flex space-x-3">
          <span className="px-3 py-1.5 bg-white border border-emerald-100 text-emerald-700 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center">
            CSV
          </span>
          <span className="px-3 py-1.5 bg-white border border-indigo-100 text-indigo-700 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center">
            XES
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-tight italic">Max size: 50 MB</p>
      </section>

      <section className="mb-8">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
          <Columns size={14} className="mr-2" />
          Mandatory Columns (CSV)
        </h4>
        <div className="space-y-4">
          {[
            { name: 'Case ID', type: 'String/ID', desc: 'Unique process instance identifier' },
            { name: 'Activity', type: 'String', desc: 'Name of the process step' },
            { name: 'Timestamp', type: 'ISO 8601', desc: 'Event occurrence date/time' }
          ].map((col) => (
            <div key={col.name} className="flex flex-col p-3 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-blue-200 transition-colors">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold text-slate-700">{col.name}</span>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{col.type}</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{col.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
          <BookOpen size={14} className="mr-2" />
          XES Standard
        </h4>
        <p className="text-[11px] text-slate-500 leading-relaxed font-medium bg-white/50 p-4 rounded-xl border border-slate-100">
          XES files must conform to the <span className="font-bold text-slate-700 underline underline-offset-2">IEEE 1849-2016</span> standard. All mandatory <code className="text-indigo-600 font-bold">concept:name</code> and <code className="text-indigo-600 font-bold">time:timestamp</code> attributes must be present.
        </p>
      </section>
    </div>
  );
};

export default UploadGuidancePanel;
