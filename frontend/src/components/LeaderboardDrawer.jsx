import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Loader2 } from 'lucide-react';
import { fetchLeaderboard } from '../services/api';

const LeaderboardDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetchLeaderboard()
        .then(data => {
          setStudents(data);
          setError(null);
        })
        .catch(err => {
          console.error(err);
          setError("Failed to load rankings");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isOpen]);

  return (
    <div className="relative h-full flex shrink-0">
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -left-6 top-1/2 -translate-y-1/2 bg-surface-raised border border-r-0 border-border shadow-[-4px_0_12px_rgba(0,0,0,0.03)] w-6 h-64 rounded-l-xl flex items-center justify-center text-text-muted hover:text-accent hover:bg-surface-elevated z-20 transition-colors duration-300 group"
      >
        <div className="w-1 h-16 bg-text-muted/40 rounded-full group-hover:bg-accent transition-colors"></div>
      </button>

      {/* Drawer */}
      <motion.div 
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: isOpen ? 320 : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="h-full bg-surface border-l border-border overflow-hidden flex flex-col transition-colors duration-300"
      >
        <div className="w-80 p-6 flex-1 flex flex-col min-w-[320px]">
          <div className="flex items-center gap-2 mb-8">
            <div className="p-1.5 bg-yellow-50 text-yellow-500 rounded-lg">
              <Trophy size={18} />
            </div>
            <h3 className="font-semibold text-text-main">Top Performers</h3>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-48 gap-2 text-text-muted">
                <Loader2 size={24} className="animate-spin text-accent" />
                <span className="text-xs">Loading rankings...</span>
              </div>
            ) : error ? (
              <div className="text-center py-8 text-xs text-red-500">{error}</div>
            ) : students.length === 0 ? (
              <div className="text-center py-12 text-xs text-text-muted">
                No attempts recorded yet. Be the first!
              </div>
            ) : (
              students.map((student, index) => (
                <div key={student.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-raised transition-colors">
                  <span className={`w-5 text-center text-xs font-medium ${index < 3 ? 'text-accent' : 'text-text-muted'}`}>
                    #{index + 1}
                  </span>
                  <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full border border-border bg-canvas" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-text-main truncate">{student.name}</h4>
                  </div>
                  <span className="text-sm font-semibold text-text-main">{student.score}%</span>
                </div>
              ))
            )}
          </div>
          
          <div className="pt-4 mt-auto border-t border-border">
            <button className="w-full py-2 text-sm text-accent hover:bg-surface-raised rounded-lg transition-colors font-medium">
              View Full Rankings
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LeaderboardDrawer;
