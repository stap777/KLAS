import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const DashboardLayout = ({ isDark }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden relative">
      
      <Header isDark={isDark} />
      
      <div className="flex-1 flex overflow-hidden relative">
        <div className="flex items-center pl-6 z-30 shrink-0">
          <Sidebar />
        </div>

        {/* Nested routes render here */}
        <Outlet />
      </div>
      
      <div className="fixed bottom-2 right-4 text-[10px] text-text-muted font-mono select-none pointer-events-none z-50">
        v1.0.21
      </div>
    </div>
  );
};

export default DashboardLayout;
