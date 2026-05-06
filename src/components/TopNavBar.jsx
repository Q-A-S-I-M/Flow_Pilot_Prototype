import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useDataset } from '../context/DatasetContext';
import { Bell, LogOut, User, Activity } from 'lucide-react';

const TopNavBar = () => {
  const { user, logout } = useAuth();
  const { activeDataset } = useDataset();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
          <Activity size={20} strokeWidth={3} />
        </div>
        <span className="text-xl font-black tracking-tight text-slate-900">
          Flow<span className="text-blue-600">Pilot</span>
        </span>
        
        {activeDataset && (
          <div className="hidden md:flex items-center space-x-3 border-l border-slate-200 pl-6 ml-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Context</span>
            <span className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold border border-slate-100 shadow-sm">
              {activeDataset.filename}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-6">
        <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-100 mx-2"></div>

        <div className="flex items-center space-x-4">
          <div className="flex flex-col text-right">
            <span className="text-xs font-bold text-slate-900">{user?.email || 'System Analyst'}</span>
            <span className="text-[9px] text-blue-600 uppercase font-black tracking-widest leading-none mt-1">PRO ACCESS</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-md border border-slate-800">
            <User size={20} />
          </div>
        </div>

        <button 
          onClick={logout}
          className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
          title="Sign Out"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default TopNavBar;
