import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useDataset } from '../context/DatasetContext';
import { useModel } from '../context/ModelContext';
import { 
  LayoutDashboard, 
  UploadCloud, 
  Database, 
  BarChart3, 
  FlaskConical,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const SidebarNav = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { activeDataset } = useDataset();
  const { activeModel } = useModel();

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Upload Log', path: '/upload', icon: UploadCloud },
    { name: 'Datasets', path: '/datasets', icon: Database },
    { 
      name: 'Analytics', 
      path: activeDataset ? `/analytics/${activeDataset.log_id}` : '/analytics/ds-123', 
      icon: BarChart3
    },
    { 
      name: 'Simulation', 
      path: activeModel ? `/simulation/${activeModel.model_id}` : '/simulation/prototype-model-123', 
      icon: FlaskConical
    },
  ];

  return (
    <aside className={`${collapsed ? 'w-20' : 'w-64'} bg-slate-900 text-slate-300 transition-all duration-300 ease-in-out flex flex-col relative z-20`}>
      <div className="p-6 flex items-center justify-between h-16 border-b border-slate-800">
        {!collapsed && <span className="font-bold text-xl tracking-tight text-white">FlowPilot</span>}
        <button onClick={() => setCollapsed(!collapsed)} className="text-slate-400 hover:text-white transition-colors">
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            {({ isActive }) => {
              const Icon = link.icon;
              return (
                <>
                  <Icon 
                    size={20} 
                    strokeWidth={isActive ? 2.5 : 2} 
                    className={collapsed ? 'mx-auto' : ''} 
                  />
                  {!collapsed && <span className="ml-4 font-semibold text-sm">{link.name}</span>}
                </>
              );
            }}
          </NavLink>
        ))}
      </nav>

      {!collapsed && (
        <div className="p-6 border-t border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-xs font-medium text-slate-400">v1.0.0 Prototype</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default SidebarNav;
