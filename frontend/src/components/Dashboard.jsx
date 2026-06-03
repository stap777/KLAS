import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import QuizDashboard from './QuizDashboard';
import LeaderboardDrawer from './LeaderboardDrawer';
import FloatingAIButton from './FloatingAIButton';
import KlasLogo from './KlasLogo';

const Dashboard = ({ isDark, onLogout }) => {
  return (
    <div className="flex flex-col h-screen w-full overflow-hidden relative">
      <div className="absolute top-10 left-12 z-50 pointer-events-none">
        <KlasLogo isDark={isDark} />
      </div>
      
      <Header isDark={isDark} onLogout={onLogout} />
      
      <div className="flex-1 flex overflow-hidden relative">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30">
          <Sidebar />
        </div>

        <div className="flex-1 flex flex-col overflow-hidden px-28">
          <QuizDashboard />
        </div>

        <LeaderboardDrawer />
      </div>

      <FloatingAIButton />
      
      <div className="fixed bottom-2 right-4 text-[10px] text-text-muted font-mono select-none pointer-events-none z-50">
        v1.0.21
      </div>
    </div>
  );
};

export default Dashboard;
