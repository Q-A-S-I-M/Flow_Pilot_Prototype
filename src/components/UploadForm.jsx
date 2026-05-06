import React from 'react';
import DropZone from './DropZone';
import FilePreviewCard from './FilePreviewCard';
import ValidationStatusPanel from './ValidationStatusPanel';
import ProgressStepper from './ProgressStepper';
import ErrorAlert from './ErrorAlert';

const UploadForm = ({
  selectedFile,
  datasetName,
  algorithm,
  validationState,
  isUploading,
  uploadProgress,
  uploadError,
  onFileSelect,
  onRemoveFile,
  onDatasetNameChange,
  onAlgorithmChange,
  onSubmit
}) => {
  const allValidationsPassed = 
    validationState.format === 'pass' && 
    validationState.size === 'pass' && 
    (selectedFile?.name.toLowerCase().endsWith('.xes') || validationState.columns === 'pass');

  return (
    <div className="space-y-8">
      {!selectedFile ? (
        <DropZone onFileSelect={onFileSelect} />
      ) : (
        <div className="space-y-8">
          <FilePreviewCard file={selectedFile} onRemove={onRemoveFile} />
          
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Dataset Name</label>
              <input
                type="text"
                value={datasetName}
                onChange={(e) => onDatasetNameChange(e.target.value)}
                className="input-field w-full"
                placeholder="e.g. Q1 2026 Procurement Log"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Mining Algorithm</label>
              <select
                value={algorithm}
                onChange={(e) => onAlgorithmChange(e.target.value)}
                className="input-field w-full"
              >
                <option value="inductive">Inductive Miner (Recommended)</option>
                <option value="alpha">Alpha Miner</option>
              </select>
              <p className="text-xs text-slate-400 mt-2 italic">Inductive Miner is best for handling noise in event logs.</p>
            </div>

            <ValidationStatusPanel validationState={validationState} />

            {uploadError && <ErrorAlert message={uploadError} onDismiss={() => {}} />}

            <button
              onClick={onSubmit}
              disabled={isUploading || !allValidationsPassed}
              className="w-full btn-primary !py-4 shadow-lg shadow-blue-600/20"
            >
              {isUploading ? 'Processing Data...' : 'Initialize Analysis'}
            </button>
          </div>
        </div>
      )}

      {isUploading && <ProgressStepper currentStep={uploadProgress} />}
    </div>
  );
};

export default UploadForm;
