import React from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart2, Users, CheckSquare, Settings, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  
  const basePath = user?.role === 'teacher' ? '/teacher' : '/student';

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: basePath },
    { icon: <BarChart2 size={20} />, label: 'Analytics', path: '/analytics' },
    { icon: <Users size={20} />, label: 'Students', path: '/students', hidden: user?.role !== 'teacher' },
  ];

  return (
    <aside className="w-20 bg-canvas/95 dark:bg-zinc-900/60 border border-border shadow-soft rounded-[2rem] flex flex-col items-center py-6 z-20 shrink-0 gap-6 transition-all duration-300 backdrop-blur-xl relative overflow-hidden">
      {/* Inner card subtle top glow */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
      <nav className="flex flex-col gap-4 w-full items-center relative z-10">
        {menuItems.filter(item => !item.hidden).map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            title={item.label}
            className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}
          >
            {item.icon}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <button title="Settings" className="nav-item">
          <Settings size={20} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
