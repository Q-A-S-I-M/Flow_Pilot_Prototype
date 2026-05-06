import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import BPMNViewer from '../components/BPMNViewer';
import AccuracyBadge from '../components/AccuracyBadge';
import ErrorAlert from '../components/ErrorAlert';
import { useDataset } from '../context/DatasetContext';
import { useModel } from '../context/ModelContext';

const ModelViewerPage = () => {
  const { model_id } = useParams();
  
  // Destructure safely with default object
  const datasetContext = useDataset() || {};
  const modelContext = useModel() || {};
  
  const { activeDataset, setActiveDataset } = datasetContext;
  const { setActiveModel, getModelByLogId } = modelContext;

  const [modelData, setModelData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const fetchModel = async () => {
      setIsLoading(true);
      
      // Clear previous active model
      if (setActiveModel) setActiveModel(null);
      
      // Prototype Mode: Mock data
      const timer = setTimeout(() => {
        const complexModel = (getModelByLogId ? getModelByLogId(model_id) : null) || {};
        const mockData = {
          log_id: model_id,
          filename: (activeDataset && activeDataset.filename) || (model_id === 'ds-123' ? 'hospital_billing_sample.csv' : model_id === 'ds-124' ? 'procure_to_pay.xes' : 'process_log.csv'),
          accuracy_score: complexModel.accuracy || 0.92,
          bpmn_xml: complexModel.bpmn_xml,
          created_at: new Date().toISOString(),
          algorithm: 'inductive',
          casesCount: 1540,
          activitiesCount: 12
        };
        setModelData(mockData);
        
        // Update global context
        if (setActiveDataset && (!activeDataset || activeDataset.log_id !== model_id)) {
          setActiveDataset({ log_id: mockData.log_id, filename: mockData.filename });
        }
        if (setActiveModel) {
          setActiveModel({ 
            model_id, 
            bpmn_xml: mockData.bpmn_xml, 
            accuracy: mockData.accuracy_score 
          });
        }
        setIsLoading(false);
      }, 1000);

      return () => clearTimeout(timer);
    };

    fetchModel();
  }, [model_id, activeDataset, setActiveDataset, setActiveModel]);

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">Loading process model...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-6">
        <ErrorAlert message={error} />
        <Link to="/dashboard" className="mt-6 btn-primary">Go Back</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full -m-6 bg-slate-50">
      {/* Action Bar */}
      <div className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center space-x-6">
          <nav className="text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center">
            <Link to="/datasets" className="hover:text-blue-600 transition-colors">Archive</Link>
            <span className="mx-3 text-slate-300">/</span>
            <span className="text-slate-700 truncate max-w-[200px]">{modelData?.filename || 'Dataset'}</span>
            <span className="mx-3 text-slate-300">/</span>
            <span className="text-blue-600">Model Viewer</span>
          </nav>
          <AccuracyBadge score={modelData?.accuracy_score} />
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={() => {
              if (!modelData?.bpmn_xml) return;
              const blob = new Blob([modelData.bpmn_xml], { type: 'application/xml' });
              const url = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = `${modelData.filename || 'model'}.bpmn`;
              link.click();
              URL.revokeObjectURL(url);
            }}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-50 transition-all flex items-center shadow-sm"
          >
            <span className="mr-2 opacity-50">⬇</span> Export BPMN
          </button>
          <Link 
            to={`/analytics/${modelData?.log_id}`} 
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
          >
            Analytics
          </Link>
          <Link 
            to={`/simulation/${model_id}`} 
            className="btn-primary !py-2 !px-4 !text-[10px] !tracking-wider"
          >
            Run Simulation
          </Link>
          <button 
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${isDrawerOpen ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
          >
            ⓘ
          </button>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden flex">
        <div className="flex-1 p-6 flex flex-col">
          <div className="flex-1 card p-2 overflow-hidden flex flex-col">
            <BPMNViewer 
              key={model_id}
              xml={modelData?.bpmn_xml} 
              onError={setError} 
            />
          </div>
        </div>

        {/* Info Drawer */}
        {isDrawerOpen && (
          <div className="w-80 bg-white border-l border-slate-200 p-8 transition-all animate-in slide-in-from-right shadow-2xl relative z-30">
            <div className="flex justify-between items-center mb-10">
              <h3 className="font-bold text-slate-900 uppercase tracking-wider text-sm">Model Details</h3>
              <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">✕</button>
            </div>
            
            <div className="space-y-8">
              <div className="card p-4 bg-slate-50 border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-widest">Dataset ID</p>
                <p className="font-mono text-[10px] break-all text-blue-600 font-bold">{model_id}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="card p-4 bg-slate-50 border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">Cases</p>
                  <p className="text-lg font-bold text-slate-900">{modelData?.casesCount || 0}</p>
                </div>
                <div className="card p-4 bg-slate-50 border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">Activities</p>
                  <p className="text-lg font-bold text-slate-900">{modelData?.activitiesCount || 0}</p>
                </div>
              </div>

              <div className="card p-6">
                <h4 className="text-[10px] font-bold text-slate-400 mb-4 uppercase tracking-widest">Discovery Engine</h4>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <span className="text-xs font-bold text-blue-800 uppercase tracking-tighter">Algorithm</span>
                  <span className="text-xs font-bold text-blue-600 uppercase">{modelData?.algorithm}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModelViewerPage;
