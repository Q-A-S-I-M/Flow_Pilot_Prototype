import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { Bar } from 'react-chartjs-2';
import { useDataset } from '../context/DatasetContext';
import { useModel } from '../context/ModelContext';
import { 
  ArrowLeft, 
  Settings2, 
  Play, 
  History, 
  TrendingDown, 
  TrendingUp, 
  Target,
  BarChart2,
  FlaskConical
} from 'lucide-react';

const SimulationPage = () => {
  const { model_id } = useParams();
  
  // Safe context access
  const datasetContext = useDataset() || {};
  const modelContext = useModel() || {};
  
  const { activeDataset } = datasetContext;
  const { activeModel } = modelContext;

  const [resourceCount, setResourceCount] = useState(5);
  const [arrivalRate, setArrivalRate] = useState(10);
  const [processingTime, setProcessingTime] = useState(30);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);
  const [history, setHistory] = useState([
    { scenario_id: '1', created_at: '2026-05-01T10:00:00Z', predicted_cycle_time: 11.2 },
    { scenario_id: '2', created_at: '2026-05-02T14:30:00Z', predicted_cycle_time: 9.8 }
  ]);

  const baselineValue = 12.4;

  const handleRunSimulation = () => {
    setIsSimulating(true);
    
    // Prototype Mode: Always succeed with a mock delay
    setTimeout(() => {
      const newResult = {
        scenario_id: Math.random().toString(36).substr(2, 9),
        created_at: new Date().toISOString(),
        predicted_cycle_time: parseFloat((baselineValue * (1 - (Math.random() * 0.3))).toFixed(1)), // Random reduction
        baseline_cycle_time: baselineValue,
        parameters_json: { resource_count: resourceCount, arrival_rate: arrivalRate, processing_time: processingTime }
      };
      setSimulationResult(newResult);
      setHistory([newResult, ...history]);
      setIsSimulating(false);
    }, 1500);
  };

  const chartData = useMemo(() => {
    if (!simulationResult) return null;
    return {
      labels: ['Cycle Time (Hours)'],
      datasets: [
        {
          label: 'Baseline',
          data: [simulationResult.baseline_cycle_time],
          backgroundColor: '#94A3B8',
        },
        {
          label: 'Predicted',
          data: [simulationResult.predicted_cycle_time],
          backgroundColor: '#2E75B6',
        }
      ]
    };
  }, [simulationResult]);

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <Link to={`/models/${model_id}`} className="w-12 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-blue-600 transition-all shadow-sm">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Process <span className="text-blue-600">Simulation</span></h1>
            <p className="text-slate-500 font-medium text-sm mt-2">
              Predictive impact analysis for: <span className="text-slate-900 font-bold">{activeDataset?.filename || activeModel?.model_id || 'Current Model'}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Config Panel */}
        <div className="lg:col-span-4 space-y-8">
          <div className="card p-8">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-8 flex items-center">
              <Settings2 size={16} className="mr-2 text-slate-400" />
              Simulation Parameters
            </h2>

            <div className="space-y-10">
              <div>
                <div className="flex justify-between mb-4">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Number of Resources</label>
                  <span className="text-blue-600 font-bold text-lg px-2 bg-blue-50 rounded-lg">{resourceCount}</span>
                </div>
                <input 
                  type="range" min="1" max="20" step="1" 
                  value={resourceCount} 
                  onChange={(e) => setResourceCount(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Case Arrival Rate</label>
                <div className="relative">
                  <input 
                    type="number" min="1" max="100" 
                    value={arrivalRate} 
                    onChange={(e) => setArrivalRate(parseFloat(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="absolute right-4 top-3.5 text-xs font-bold text-slate-400 uppercase">cases/h</span>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Processing Time</label>
                <div className="relative">
                  <input 
                    type="number" min="1" max="480" 
                    value={processingTime} 
                    onChange={(e) => setProcessingTime(parseFloat(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="absolute right-4 top-3.5 text-xs font-bold text-slate-400 uppercase">min</span>
                </div>
              </div>

              <button
                onClick={handleRunSimulation}
                disabled={isSimulating}
                className="w-full btn-primary !py-4 shadow-lg shadow-blue-600/20 flex items-center justify-center"
              >
                {isSimulating ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Simulating...
                  </div>
                ) : (
                  <>
                    <Play size={16} className="mr-2 fill-current" />
                    Run Simulation
                  </>
                )}
              </button>

              {/* Simulation History List */}
              <div className="pt-8 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6 flex items-center justify-between">
                  <span className="flex items-center">
                    <History size={14} className="mr-2" />
                    Previous Runs
                  </span>
                  <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-lg">{history.length}</span>
                </h3>
                <div className="space-y-3 max-h-[240px] overflow-y-auto pr-2 scrollbar-hide">
                  {history.map((run) => (
                    <button
                      key={run.scenario_id}
                      onClick={() => setSimulationResult({ ...run, baseline_cycle_time: baselineValue })}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 group ${
                        simulationResult?.scenario_id === run.scenario_id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Scenario: {run.scenario_id}</span>
                        <span className="text-[10px] font-medium text-slate-400">{new Date(run.created_at).toLocaleTimeString()}</span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{run.predicted_cycle_time}h</span>
                        <span className="text-[10px] font-bold text-blue-600 uppercase opacity-0 group-hover:opacity-100 transition-opacity">Reload →</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Result Panel */}
        <div className="lg:col-span-8">
          {!simulationResult ? (
            <div className="h-full card border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-20 text-center group">
              <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mb-8 group-hover:scale-110 group-hover:text-blue-100 transition-all duration-500">
                <FlaskConical size={48} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">Ready to Simulate</h3>
              <p className="text-slate-500 max-w-sm text-sm font-medium leading-relaxed">Adjust the parameters on the left and click "Run Simulation" to see the predicted impact on your process.</p>
            </div>
          ) : (
            <div className="space-y-10 animate-in fade-in zoom-in duration-500">
              <div className="card p-12 text-center relative overflow-hidden">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Predicted Cycle Time</p>
                <div className="flex items-center justify-center space-x-4 mb-8">
                  <span className="text-8xl font-bold text-slate-900 tracking-tight">{simulationResult.predicted_cycle_time}</span>
                  <span className="text-2xl text-slate-400 font-bold uppercase mt-6 tracking-wider">hours</span>
                </div>
                
                {(() => {
                  const delta = ((simulationResult.baseline_cycle_time - simulationResult.predicted_cycle_time) / simulationResult.baseline_cycle_time) * 100;
                  const isPositive = delta >= 0;
                  return (
                    <div className={`inline-flex items-center px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider shadow-sm ${isPositive ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                      {isPositive ? <TrendingDown size={16} className="mr-2" /> : <TrendingUp size={16} className="mr-2" />}
                      {isPositive ? 'Cycle Time Reduction' : 'Cycle Time Increase'}: {Math.abs(delta).toFixed(1)}%
                    </div>
                  );
                })()}

                {((simulationResult.baseline_cycle_time - simulationResult.predicted_cycle_time) / simulationResult.baseline_cycle_time) >= 0.2 && (
                  <div className="mt-10 p-4 bg-blue-600 text-white rounded-2xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-blue-600/20 flex items-center justify-center mx-auto max-w-sm">
                    <Target size={16} className="mr-2" /> 🎯 Efficiency Target Met: ≥20% Improvement
                  </div>
                )}
              </div>

              <div className="card p-10">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-10 flex items-center">
                  <BarChart2 size={18} className="mr-3 text-blue-600" />
                  Impact Comparison
                </h3>
                <div className="h-80">
                  <Bar 
                    data={chartData} 
                    options={{ 
                      maintainAspectRatio: false, 
                      indexAxis: 'y', 
                      plugins: {
                        legend: {
                          labels: { font: { weight: 'bold', family: 'Inter', size: 12 } }
                        }
                      },
                      scales: {
                        x: { grid: { display: false } },
                        y: { grid: { display: false } }
                      }
                    }} 
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SimulationPage;
