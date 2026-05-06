import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import DropZone from '../components/DropZone';
import FilePreviewCard from '../components/FilePreviewCard';
import ValidationStatusPanel from '../components/ValidationStatusPanel';
import UploadGuidancePanel from '../components/UploadGuidancePanel';
import { useDataset } from '../context/DatasetContext';
import { useModel } from '../context/ModelContext';
import { 
  Plus, 
  Settings2, 
  Zap, 
  ChevronRight,
  Loader2
} from 'lucide-react';

const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [datasetName, setDatasetName] = useState('');
  const [algorithm, setAlgorithm] = useState('inductive');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState(null);
  const [validationState, setValidationState] = useState({
    format: 'pending',
    size: 'pending',
    columns: 'pending'
  });

  const navigate = useNavigate();
  const { setActiveDataset, addDataset } = useDataset();
  const { setActiveModel, getModelByLogId } = useModel();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    runClientValidation(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setValidationState({ format: 'pending', size: 'pending', columns: 'pending' });
  };

  const runClientValidation = (file) => {
    const newState = { format: 'pending', size: 'pending', columns: 'pending' };
    
    // Format check (VAL-01)
    if (file.name.toLowerCase().endsWith('.csv') || file.name.toLowerCase().endsWith('.xes')) {
      newState.format = 'pass';
    } else {
      newState.format = 'fail';
    }

    // Size check (VAL-02)
    if (file.size <= 50 * 1024 * 1024) {
      newState.size = 'pass';
    } else {
      newState.size = 'fail';
    }

    // Column detection for CSV (VAL-03 to VAL-05)
    if (file.name.toLowerCase().endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const firstLine = text.split('\n')[0].toLowerCase();
        const hasCaseId = firstLine.includes('case id') || firstLine.includes('caseid') || firstLine.includes('case_id') || firstLine.includes('case:concept:name');
        const hasActivity = firstLine.includes('activity name') || firstLine.includes('activity') || firstLine.includes('concept:name');
        const hasTimestamp = firstLine.includes('timestamp') || firstLine.includes('time:timestamp') || firstLine.includes('date');

        setValidationState(prev => ({ 
          ...prev, 
          columns: (hasCaseId && hasActivity && hasTimestamp) ? 'pass' : 'fail' 
        }));
      };
      reader.readAsText(file.slice(0, 2048));
    } else {
      newState.columns = 'na';
    }

    setValidationState(newState);
  };

  const handleUpload = () => {
    setIsUploading(true);
    setUploadProgress(1); // Uploading File
    setUploadError(null);

    // Prototype Mode: Simulate the entire pipeline with mock data
    setTimeout(() => {
      setUploadProgress(2); // Validating
      
      setTimeout(() => {
        setUploadProgress(3); // Mining
        
        setTimeout(() => {
          setUploadProgress(4); // Storing
          
          setTimeout(() => {
             setIsUploading(false);
             // Assign specific log_id based on filename for complex model mapping
             let mockLogId = 'ds-' + Math.random().toString(36).substr(2, 5);
             if (selectedFile.name.toLowerCase().includes('billing')) mockLogId = 'ds-123';
             if (selectedFile.name.toLowerCase().includes('procure')) mockLogId = 'ds-124';

             const newDataset = { 
               log_id: mockLogId, 
               filename: selectedFile.name,
               upload_date: new Date().toISOString(),
               algorithm: algorithm,
               status: 'Processed',
               accuracy_score: 0.94
             };
             
             addDataset(newDataset);
             setActiveDataset({ log_id: mockLogId, filename: selectedFile.name });
             
             const complexModel = getModelByLogId(mockLogId);
             setActiveModel({
               ...complexModel,
               model_id: complexModel.model_id === 'ds-123' || complexModel.model_id === 'ds-124' ? complexModel.model_id : 'model-' + Math.random().toString(36).substr(2, 5)
             });
             
             navigate(`/models/${mockLogId}`);
           }, 800);
        }, 1200);
      }, 1000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Mine <span className="text-blue-600">Process</span></h1>
        <p className="text-slate-500 font-medium text-sm mt-2 uppercase tracking-widest">Reconstruct process models from event logs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          {!selectedFile ? (
            <DropZone onFileSelect={handleFileSelect} />
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                  <Plus size={14} className="mr-2" />
                  Selected Resource
                </h3>
                <FilePreviewCard file={selectedFile} onRemove={() => setSelectedFile(null)} />
              </div>

              <div className="card p-8">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8 flex items-center">
                  <Settings2 size={16} className="mr-2" />
                  Mining Configuration
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-slate-700">Discovery Algorithm</label>
                    <div className="space-y-3">
                      {[
                        { id: 'inductive', name: 'Inductive Miner', desc: 'Guarantees sound models' },
                        { id: 'alpha', name: 'Alpha Miner', desc: 'Classic discovery approach' },
                        { id: 'heuristic', name: 'Heuristic Miner', desc: 'Handles noise & frequency' }
                      ].map((alg) => (
                        <div 
                          key={alg.id}
                          onClick={() => setAlgorithm(alg.id)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center justify-between group ${
                            algorithm === alg.id 
                              ? 'border-blue-600 bg-blue-50 shadow-md' 
                              : 'border-slate-100 hover:border-blue-200 bg-slate-50/50'
                          }`}
                        >
                          <div>
                            <p className={`font-bold text-sm ${algorithm === alg.id ? 'text-blue-700' : 'text-slate-700'}`}>{alg.name}</p>
                            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">{alg.desc}</p>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            algorithm === alg.id ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                          }`}>
                            {algorithm === alg.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-slate-700">Pre-Mining Validation</label>
                    <ValidationStatusPanel status={validationState} />
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={handleUpload}
                    disabled={isUploading}
                    className="btn-primary !px-10 !py-4 shadow-lg shadow-blue-600/20 flex items-center space-x-3 group"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        <span>Mining...</span>
                      </>
                    ) : (
                      <>
                        <Zap size={20} className="group-hover:fill-current transition-all" />
                        <span className="text-base">Reconstruct Model</span>
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <UploadGuidancePanel />
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
