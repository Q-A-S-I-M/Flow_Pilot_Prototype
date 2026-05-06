import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import StatusBadge from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import { useDataset } from '../context/DatasetContext';
import { useModel } from '../context/ModelContext';
import { 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  Archive, 
  Trash2, 
  ExternalLink 
} from 'lucide-react';

const DatasetsPage = () => {
  const { allDatasets: datasets, setAllDatasets: setDatasets, setActiveDataset } = useDataset();
  const { getModelByLogId, setActiveModel } = useModel();
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [datasetToDelete, setDatasetToDelete] = useState(null);
  
  const navigate = useNavigate();

  const handleView = (dataset) => {
    setActiveDataset({ log_id: dataset.log_id, filename: dataset.filename });
    const model = getModelByLogId(dataset.log_id);
    setActiveModel(model);
    navigate(`/models/${model.model_id}`);
  };

  const openDeleteModal = (dataset) => {
    setDatasetToDelete(dataset);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!datasetToDelete) return;
    try {
      await axiosInstance.delete(`/datasets/${datasetToDelete.log_id}`);
      setDatasets(datasets.filter(d => d.log_id !== datasetToDelete.log_id));
      setIsDeleteModalOpen(false);
      setDatasetToDelete(null);
    } catch (err) {
      alert('Failed to delete dataset.');
    }
  };

  const filteredDatasets = datasets.filter(d => {
    const matchesSearch = d.filename.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Data <span className="text-blue-600">Archive</span></h1>
          <p className="text-slate-500 font-medium text-sm mt-2">Manage and switch between your event log datasets</p>
        </div>
        <Link to="/upload" className="btn-primary flex items-center space-x-2">
          <span>Upload New Log</span>
          <Plus size={18} />
        </Link>
      </div>

      <div className="card p-4 flex flex-wrap gap-4 bg-slate-50/50">
        <div className="flex-1 min-w-[240px] relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Filter by filename..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full !bg-white !pl-10"
          />
        </div>
        <div className="relative min-w-[160px]">
          <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-full !bg-white !pl-10"
          >
            <option value="All">All Status</option>
            <option value="Processed">Processed</option>
            <option value="Processing">Processing</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Filename</th>
              <th className="px-6 py-4">Upload Date</th>
              <th className="px-6 py-4">Algorithm</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Accuracy</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-400 font-medium">Synchronizing records...</td></tr>
            ) : filteredDatasets.length === 0 ? (
              <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-400 font-medium">No records found matching criteria.</td></tr>
            ) : (
              filteredDatasets.map((d) => (
                <tr key={d.log_id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                        {d.filename.endsWith('.csv') ? <FileText size={18} /> : <Archive size={18} />}
                      </div>
                      <span className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">{d.filename}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{new Date(d.upload_date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-tighter">{d.algorithm}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={d.status === 'Processed' ? 'pass' : d.status === 'Processing' ? 'pending' : 'fail'} size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    {d.accuracy_score ? (
                      <span className={`text-sm font-bold ${
                        d.accuracy_score >= 0.85 ? 'text-green-600' :
                        d.accuracy_score >= 0.70 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {(d.accuracy_score * 100).toFixed(1)}%
                      </span>
                    ) : '--'}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {d.status === 'Processed' && (
                      <button 
                        onClick={() => handleView(d)} 
                        className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-blue-600 hover:text-white transition-all flex items-center inline-flex"
                      >
                        <ExternalLink size={12} className="mr-1.5" /> Open
                      </button>
                    )}
                    <button onClick={() => openDeleteModal(d)} className="p-2 text-slate-300 hover:text-red-500 transition-colors inline-flex">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ConfirmModal 
        isOpen={isDeleteModalOpen}
        title="Delete Dataset?"
        message={`Are you sure you want to delete "${datasetToDelete?.filename}"? This will permanently delete the dataset and all associated process models and simulations.`}
        onConfirm={handleDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </div>
  );
};

export default DatasetsPage;
