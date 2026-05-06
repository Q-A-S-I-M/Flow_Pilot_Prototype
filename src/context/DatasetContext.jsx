import React, { createContext, useContext, useState } from 'react';

const DatasetContext = createContext();

export const DatasetProvider = ({ children }) => {
  const [activeDataset, setActiveDataset] = useState({
    log_id: 'ds-123',
    filename: 'hospital_billing_sample.csv'
  });

  const [allDatasets, setAllDatasets] = useState([
    { log_id: 'ds-123', filename: 'hospital_billing_sample.csv', upload_date: '2026-04-20T10:00:00Z', algorithm: 'inductive', status: 'Processed', accuracy_score: 0.89 },
    { log_id: 'ds-124', filename: 'procure_to_pay.xes', upload_date: '2026-04-22T14:30:00Z', algorithm: 'inductive', status: 'Processed', accuracy_score: 0.94 },
    { log_id: 'ds-125', filename: 'supply_chain_v2.csv', upload_date: '2026-05-01T09:15:00Z', algorithm: 'alpha', status: 'Processing', accuracy_score: null },
    { log_id: 'ds-126', filename: 'customer_service.csv', upload_date: '2026-05-02T16:45:00Z', algorithm: 'inductive', status: 'Failed', accuracy_score: null },
  ]);

  const addDataset = (dataset) => {
    setAllDatasets(prev => [dataset, ...prev]);
  };

  return (
    <DatasetContext.Provider value={{ activeDataset, setActiveDataset, allDatasets, setAllDatasets, addDataset }}>
      {children}
    </DatasetContext.Provider>
  );
};

export const useDataset = () => useContext(DatasetContext);
