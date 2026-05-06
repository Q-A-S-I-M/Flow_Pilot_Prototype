import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DatasetProvider } from './context/DatasetContext';
import { ModelProvider } from './context/ModelContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import UploadPage from './pages/UploadPage';
import ModelViewerPage from './pages/ModelViewerPage';
import AnalyticsDashboardPage from './pages/AnalyticsDashboardPage';
import SimulationPage from './pages/SimulationPage';
import DatasetsPage from './pages/DatasetsPage';
import NotFoundPage from './pages/NotFoundPage';
import AppShell from './components/AppShell';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <DatasetProvider>
        <ModelProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              
              <Route path="/" element={
                <ProtectedRoute>
                  <AppShell />
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="upload" element={<UploadPage />} />
                <Route path="models/:model_id" element={<ModelViewerPage />} />
                <Route path="analytics/:dataset_id" element={<AnalyticsDashboardPage />} />
                <Route path="simulation/:model_id" element={<SimulationPage />} />
                <Route path="datasets" element={<DatasetsPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Router>
        </ModelProvider>
      </DatasetProvider>
    </AuthProvider>
  );
};

export default App;
