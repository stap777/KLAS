import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import KlasLogo from './KlasLogo';

import {
  HelpCircle,
  ChevronDown,
  LogOut,
  Moon,
  Sun
} from 'lucide-react';

const Header = ({
  isDark
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="relative h-24 flex justify-between items-center px-8 z-10 shrink-0">
      <div className="flex-1 flex items-center pl-4">
        <KlasLogo isDark={isDark} />
      </div>

      {/* USER DROPDOWN */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
        <div
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-3 cursor-pointer bg-surface hover:bg-surface-raised p-1.5 pr-3 rounded-full transition-colors border border-border shadow-sm"
        >
          <div className="w-8 h-8 rounded-full bg-accent/10 border border-border text-accent flex items-center justify-center font-bold text-xs uppercase">
            {user?.name?.[0] || 'U'}
          </div>

          <div className="text-left hidden sm:block">
            <p className="text-sm font-medium text-text-main leading-tight">
              {user?.name || 'User'}
            </p>
            <p className="text-xs text-text-muted capitalize">
              {user?.role || 'Guest'}
            </p>
          </div>

          <ChevronDown
            size={14}
            className="text-text-muted ml-1"
          />
        </div>

        <AnimatePresence>
          {dropdownOpen && (
            <>
              {/* Click-away backdrop */}
              <div 
                className="fixed inset-0 z-40 cursor-default" 
                onClick={() => setDropdownOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10, x: '-50%' }}
                animate={{ opacity: 1, scale: 1, y: 0, x: '-50%' }}
                exit={{ opacity: 0, scale: 0.95, y: -10, x: '-50%' }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute top-full mt-2 left-1/2 w-48 bg-canvas rounded-xl shadow-lg border border-border py-2 z-50"
              >
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-sm text-left flex items-center gap-2 hover:bg-surface transition-colors text-red-600 font-medium"
                >
                  <LogOut size={14} />
                  Log Out
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex justify-end items-center gap-4">
        <div className="text-xs font-medium text-text-muted mr-2">
          {time}
        </div>



        <button className="flex items-center justify-center w-8 h-8 rounded-full text-text-muted hover:bg-surface hover:text-text-main transition-colors">
          <HelpCircle size={18} />
        </button>
      </div>
    </header>
  );
};

export default Header;
