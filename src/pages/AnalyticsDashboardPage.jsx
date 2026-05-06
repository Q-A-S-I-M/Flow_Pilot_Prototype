import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import BPMNViewer from '../components/BPMNViewer';
import { useModel } from '../context/ModelContext';
import { useDataset } from '../context/DatasetContext';
import { 
  TrendingUp, 
  Clock, 
  Hourglass, 
  AlertCircle, 
  ArrowLeft, 
  Play,
  CheckCircle2
} from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement);

const KPICard = ({ label, value, unit, icon: Icon, color, chartData }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1 min-w-[240px]">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</p>
        <div className="flex items-baseline">
          <h3 className="text-2xl font-bold text-gray-800">{value || 0}</h3>
          <span className="text-xs text-gray-500 ml-1">{unit}</span>
        </div>
        {chartData && (
          <div className="h-[60px] mt-4">
            <Line 
              data={chartData} 
              options={{ 
                maintainAspectRatio: false, 
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                scales: { x: { display: false }, y: { display: false } },
                elements: { point: { radius: 0 }, line: { tension: 0.4 } }
              }} 
            />
          </div>
        )}
      </div>
      <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center shrink-0`}>
        <Icon size={20} className={color.replace('bg-', 'text-').replace('-50', '-600')} />
      </div>
    </div>
  </div>
);

const AnalyticsDashboardPage = () => {
  const { dataset_id } = useParams();
  const modelContext = useModel() || {};
  const datasetContext = useDataset() || {};

  const { getModelByLogId, activeModel, setActiveModel } = modelContext;
  const { allDatasets, activeDataset, setActiveDataset } = datasetContext;

  const [analyticsData, setAnalyticsData] = useState(null);
  const [bottlenecks, setBottlenecks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setIsLoading(true);
      
      // Sync active model and dataset if needed (e.g., on refresh)
      if (getModelByLogId && (!activeModel || activeModel.model_id !== dataset_id)) {
        const model = getModelByLogId(dataset_id);
        if (setActiveModel) setActiveModel(model);
      }
      
      if (allDatasets && (!activeDataset || activeDataset.log_id !== dataset_id)) {
        const dataset = allDatasets.find(d => d.log_id === dataset_id);
        if (dataset && setActiveDataset) {
          setActiveDataset({ log_id: dataset.log_id, filename: dataset.filename });
        }
      }

      // Prototype Mode: Load mock data after a delay
      const timer = setTimeout(() => {
        setAnalyticsData({
          avgThroughput: 145,
          avgCycleTime: 12.4,
          avgWaitingTime: 45,
          bottleneckCount: 4,
          modelConfidence: 'HIGH'
        });
        setBottlenecks([
          { activity_name: 'Manual Approval', severity: 'high', avg_wait_minutes: 120, frequency: 450 },
          { activity_name: 'Document Verification', severity: 'medium', avg_wait_minutes: 45, frequency: 890 },
          { activity_name: 'Payment Processing', severity: 'low', avg_wait_minutes: 15, frequency: 1200 },
          { activity_name: 'Initial Review', severity: 'low', avg_wait_minutes: 10, frequency: 1250 }
        ]);
        setIsLoading(false);
      }, 1000);

      return () => clearTimeout(timer);
    };

    fetchAnalytics();
  }, [dataset_id]);

  const sparklineData = useMemo(() => (color) => ({
    labels: ['', '', '', '', '', '', ''],
    datasets: [{
      data: [65, 59, 80, 81, 56, 55, 40],
      borderColor: color,
      borderWidth: 2,
      fill: false,
    }]
  }), []);

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Process <span className="text-blue-600">Analytics</span></h1>
          <p className="text-slate-500 font-medium text-sm mt-2">
            Performance insights for dataset: <span className="text-slate-900 font-bold">{activeDataset?.filename || dataset_id}</span>
          </p>
        </div>
        <div className="flex space-x-4">
          <Link 
            to={`/models/${dataset_id}`} 
            className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all shadow-sm flex items-center"
          >
            <ArrowLeft size={16} className="mr-2" /> View Model
          </Link>
          <Link 
            to={`/simulation/${dataset_id}`}
            className="btn-primary shadow-lg shadow-blue-600/20 flex items-center"
          >
            <Play size={16} className="mr-2 fill-current" /> Run What-If Simulation
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard label="Throughput" value={analyticsData?.avgThroughput} unit="cases/day" icon={TrendingUp} color="bg-blue-50" chartData={sparklineData('#2563eb')} />
        <KPICard label="Cycle Time" value={analyticsData?.avgCycleTime} unit="hours" icon={Clock} color="bg-green-50" chartData={sparklineData('#16a34a')} />
        <KPICard label="Waiting Time" value={analyticsData?.avgWaitingTime} unit="min" icon={Hourglass} color="bg-amber-50" chartData={sparklineData('#d97706')} />
        <KPICard label="Bottlenecks" value={analyticsData?.bottleneckCount} unit="detected" icon={AlertCircle} color="bg-red-50" chartData={sparklineData('#dc2626')} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card p-8 relative overflow-hidden group">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-8 flex items-center">
            <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
            Bottleneck Heatmap
          </h2>
          <div className="h-[500px] rounded-2xl border border-slate-100 overflow-hidden flex flex-col">
            {activeModel?.bpmn_xml ? (
              <BPMNViewer 
                xml={activeModel.bpmn_xml} 
                onError={() => {}} 
              />
            ) : (
              <div className="flex-1 bg-slate-50 flex items-center justify-center text-slate-400 font-semibold text-sm">
                Rendering Process Map...
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div className="card p-8">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-8">Performance Report</h2>
            <div className="space-y-6">
              {bottlenecks.map((b, i) => (
                <div key={i} className="flex items-center justify-between group p-3 hover:bg-slate-50 rounded-xl transition-colors">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700">{b.activity_name}</span>
                    <span className="text-xs text-slate-500">Avg Delay: {b.avg_wait_minutes}m</span>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full ${
                    b.severity === 'high' ? 'bg-red-500' :
                    b.severity === 'medium' ? 'bg-amber-500' :
                    'bg-green-500'
                  }`}></div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-8 bg-blue-50 border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Analysis Confidence</h3>
              <div className="flex items-center text-blue-600 font-bold text-xs bg-white px-2.5 py-1 rounded-lg shadow-sm">
                <CheckCircle2 size={14} className="mr-1.5" /> 94%
              </div>
            </div>
            <p className="text-xs text-blue-700 leading-relaxed font-medium">
              High-quality process discovery detected. The analytics engine reports a 0.94 accuracy score for the current dataset.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboardPage;
