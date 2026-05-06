import React from 'react';
import { Outlet } from 'react-router-dom';
import TopNavBar from './TopNavBar';
import SidebarNav from './SidebarNav';

const AppShell = () => {
  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      <SidebarNav />
      <div className="flex flex-col flex-1 overflow-hidden relative">
        <TopNavBar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppShell;
