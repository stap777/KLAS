import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FloatingAIButton from '../components/FloatingAIButton';
import QuizGenerator from '../components/QuizGenerator';

const TeacherDashboard = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto px-12 md:px-16 lg:px-20 relative transition-colors duration-300">
      
      <AnimatePresence mode="wait">
        {!isGenerating ? (
          <motion.div 
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full py-12 flex flex-col min-h-full items-center justify-center"
          >
            <div className="p-12 bg-canvas/95 dark:bg-zinc-900/60 border border-border rounded-[2rem] shadow-2xl backdrop-blur-xl flex flex-col gap-8 transition-all duration-300 w-full max-w-4xl min-h-[60vh] items-center justify-center relative overflow-hidden">
              {/* Inner card subtle top glow */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

              <h2 className="text-3xl font-black text-text-main uppercase tracking-tight mb-4 relative z-10">Teacher Workspace</h2>
              <p className="text-text-muted text-sm max-w-lg text-center relative z-10 leading-relaxed">
                Manage your quizzes, view analytics, and generate new content with AI from this focused dashboard.
              </p>
              {/* Abstract decorative blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-surface-elevated rounded-full blur-3xl opacity-20 pointer-events-none"></div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="generator"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full flex-1"
          >
            <QuizGenerator onCancel={() => setIsGenerating(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {!isGenerating && (
        <div onClick={() => setIsGenerating(true)}>
          <FloatingAIButton />
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
