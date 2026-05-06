import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import axiosInstance from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { useDataset } from '../context/DatasetContext';
import { 
  Plus, 
  Files, 
  GitBranch, 
  Target, 
  Zap, 
  FileText, 
  Archive,
  BarChart2,
  ArrowRight
} from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const { allDatasets } = useDataset();
  const [stats, setStats] = useState({
    datasetsCount: 12,
    modelsCount: 8,
    avgAccuracy: 92.4,
    analysesCount: 45
  });
  
  const recentModels = allDatasets.slice(0, 3);

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Project <span className="text-blue-600">Dashboard</span></h1>
          <p className="text-slate-500 font-semibold uppercase tracking-wider text-xs mt-2">Welcome back, {user?.email || 'System Analyst'}</p>
        </div>
        <Link 
          to="/upload" 
          className="btn-primary flex items-center space-x-2"
        >
          <span>Upload New Log</span>
          <Plus size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Datasets" 
          value={stats.datasetsCount} 
          icon={Files} 
          delta="+2 this week" 
          deltaColor="green" 
        />
        <StatCard 
          label="Process Models" 
          value={stats.modelsCount} 
          icon={GitBranch} 
          delta="+1 this week" 
          deltaColor="green" 
        />
        <StatCard 
          label="Avg. Accuracy" 
          value={`${stats.avgAccuracy}%`} 
          icon={Target} 
          delta="+0.5% improvement" 
          deltaColor="green" 
        />
        <StatCard 
          label="Analyses Run" 
          value={stats.analysesCount} 
          icon={Zap} 
          delta="+12 today" 
          deltaColor="green" 
        />
      </div>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Recent Analysis</h2>
          <Link to="/datasets" className="text-blue-600 hover:text-blue-700 text-xs font-bold uppercase tracking-wider transition-colors flex items-center">
            Full Archive <ArrowRight size={14} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentModels.map((model) => (
            <div key={model.log_id} className="card p-6 hover:border-blue-300 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {model.filename.endsWith('.csv') ? <FileText size={24} /> : <Archive size={24} />}
                </div>
                <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
                  model.accuracy_score >= 0.85 ? 'bg-green-50 text-green-700 border border-green-100' : 
                  model.accuracy_score >= 0.70 ? 'bg-amber-50 text-amber-700 border border-amber-100' : 
                  'bg-red-50 text-red-700 border border-red-100'
                }`}>
                  {(model.accuracy_score * 100).toFixed(0)}% Accuracy
                </span>
              </div>
              <h3 className="font-bold text-slate-900 truncate mb-1">{model.filename}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Uploaded: {new Date(model.upload_date).toLocaleDateString()}</p>
              <div className="flex space-x-3">
                <Link 
                  to={`/models/${model.log_id}`} 
                  className="flex-1 text-center bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-600 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border border-slate-100"
                >
                  View Model
                </Link>
                <Link 
                  to={`/analytics/${model.log_id}`} 
                  className="w-12 h-12 flex items-center justify-center bg-slate-50 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-xl transition-all border border-slate-100"
                >
                  <BarChart2 size={20} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Project Milestones</h2>
          <div className="flex space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
            <div className="w-2 h-2 rounded-full bg-slate-200"></div>
            <div className="w-2 h-2 rounded-full bg-slate-200"></div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <tr>
                <th className="px-8 py-4 border-b border-slate-50">Task Name</th>
                <th className="px-8 py-4 border-b border-slate-50">Target Date</th>
                <th className="px-8 py-4 border-b border-slate-50">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { name: 'System Architecture Design', date: '2026-02-15', status: 'Complete' },
                { name: 'Core Mining Engine Dev', date: '2026-03-20', status: 'Complete' },
                { name: 'UI Prototype V1', date: '2026-04-05', status: 'Complete' },
                { name: 'Integration Testing', date: '2026-05-10', status: 'On Track' }
              ].map((m, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-5 text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">{m.name}</td>
                  <td className="px-8 py-5 text-xs font-medium text-slate-400">{m.date}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      m.status === 'Complete' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
