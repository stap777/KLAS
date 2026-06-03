import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2, PlayCircle, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuizCard = ({ id, title, topic, teacher, dueDate, progress, status }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      onClick={() => navigate(`/quiz/${id}`)}
      className="card-base w-72 flex-shrink-0 group overflow-hidden cursor-pointer relative bg-surface-elevated border-0 ring-1 ring-border shadow-sm transition-colors duration-300"
      variants={{
        initial: { scale: 1, y: 0 },
        hover: { scale: 1.02, y: -2 }
      }}
      initial="initial"
      whileHover="hover"
      animate="initial"
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {/* Default Visible State */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div className="w-10 h-10 rounded-md bg-canvas shadow-sm border border-border text-text-main flex items-center justify-center font-bold text-lg transition-colors">
            {title.charAt(0)}
          </div>
          <button className="text-text-muted hover:text-text-main transition-colors">
            <MoreHorizontal size={18} />
          </button>
        </div>
        <h3 className="font-semibold text-text-main text-base mb-1 truncate">{title}</h3>
        <p className="text-xs text-text-muted flex items-center gap-1">
          <span className={`w-2 h-2 rounded-full ${
            status === 'missed' ? 'bg-red-500' : 
            status === 'attempted' ? 'bg-green-500' : 'bg-text-muted'
          }`}></span>
          {topic}
        </p>
      </div>

      {/* Hover Reveal State */}
      <motion.div 
        variants={{
          initial: { y: '100%' },
          hover: { y: 0 }
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="absolute inset-0 bg-surface p-5 flex flex-col justify-between border-t border-border"
      >
        <div>
          <h3 className="font-semibold text-text-main text-sm mb-3 truncate">{title}</h3>
          <div className="space-y-2 text-xs text-text-muted">
            <p className="flex justify-between"><span>Topic:</span> <span className="font-medium text-text-main">{topic}</span></p>
            <p className="flex justify-between"><span>Teacher:</span> <span className="font-medium text-text-main">{teacher}</span></p>
            <p className="flex justify-between"><span>Due:</span> <span className="font-medium text-text-main">{dueDate}</span></p>
            <p className="flex justify-between"><span>Progress:</span> <span className="font-medium text-text-main">{progress}%</span></p>
          </div>
          
          <div className="w-full bg-surface-raised border border-border h-2 rounded-full mt-3 overflow-hidden">
            <div className="bg-text-main h-full rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        
        <div className="flex gap-2 mt-4">
          <button 
            onClick={(e) => { e.stopPropagation(); /* handle details */ }}
            className="flex-1 bg-surface hover:bg-surface-raised text-text-main text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-full transition-all flex items-center justify-center gap-1 border border-border shadow-subtle"
          >
            Details
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); navigate(`/quiz/${id}`); }}
            className="flex-1 bg-accent hover:opacity-90 text-canvas text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-full transition-all flex items-center justify-center gap-1.5 shadow-soft"
          >
            {status === 'attempted' ? <CheckCircle2 size={12} /> : <PlayCircle size={12} />}
            {status === 'attempted' ? 'Review' : 'Start'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default QuizCard;
