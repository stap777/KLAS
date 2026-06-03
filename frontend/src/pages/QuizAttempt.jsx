import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, Award, LayoutDashboard } from 'lucide-react';

const mockQuiz = {
  title: "Introduction to React",
  subject: "Computer Science",
  teacher: "Dr. Smith",
  questions: [
    {
      question: "What is React primarily used for?",
      options: ["Database management", "Building user interfaces", "Server-side routing", "Creating operating systems"],
      answer: "Building user interfaces"
    },
    {
      question: "What is a React Hook?",
      options: ["A fishing tool", "A special function that lets you 'hook into' React state and lifecycle features", "A DOM element", "A CSS framework"],
      answer: "A special function that lets you 'hook into' React state and lifecycle features"
    },
    {
      question: "Which of the following is true about React components?",
      options: ["They must always be class-based", "They return HTML directly", "They are reusable pieces of UI", "They cannot accept inputs"],
      answer: "They are reusable pieces of UI"
    },
    {
      question: "What does JSX stand for?",
      options: ["JavaScript XML", "Java Syntax Extension", "JSON X", "JavaScript Execution"],
      answer: "JavaScript XML"
    },
    {
      question: "How do you pass data from a parent to a child component?",
      options: ["Using state", "Using props", "Using context", "Using Redux"],
      answer: "Using props"
    }
  ]
};

import { useNavigate } from 'react-router-dom';

const QuizAttempt = () => {

    const navigate = useNavigate();

  // Timer effect
  useEffect(() => {
    if (isSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (option) => {
    setAnswers(prev => ({ ...prev, [currentIdx]: option }));
  };

  const handleNext = () => {
    if (currentIdx < mockQuiz.questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    const correctCount = mockQuiz.questions.filter((q, i) => q.answer === answers[i]).length;
    const total = mockQuiz.questions.length;
    const percentage = Math.round((correctCount / total) * 100);

    return (
      <div className="w-full h-full flex items-center justify-center bg-canvas p-6 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md bg-canvas/95 dark:bg-zinc-900/60 border border-border rounded-[2rem] p-10 flex flex-col items-center text-center shadow-2xl backdrop-blur-xl relative overflow-hidden"
        >
          {/* Inner card subtle top glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

          <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
            <Award size={40} />
          </div>
          <h2 className="text-3xl font-black text-text-main uppercase tracking-tight mb-2">Quiz Completed</h2>
          <p className="text-text-muted mb-8 text-sm">You've successfully finished the assessment.</p>
          
          <div className="w-full bg-surface rounded-2xl p-6 mb-8 flex justify-between items-center border border-border">
            <div className="flex flex-col items-start">
              <span className="text-xs text-text-muted font-bold uppercase tracking-wider mb-1">Final Score</span>
              <span className="text-3xl font-black text-text-main">{percentage}%</span>
            </div>
            <div className="h-12 w-[1px] bg-border"></div>
            <div className="flex flex-col items-end">
              <span className="text-xs text-text-muted font-bold uppercase tracking-wider mb-1">Correct Answers</span>
              <span className="text-xl font-black text-text-main">{correctCount} / {total}</span>
            </div>
          </div>

          <button 
            onClick={() => navigate('/student')}
            className="w-full py-4 bg-accent hover:opacity-90 text-canvas font-bold text-xs uppercase tracking-wider rounded-full flex items-center justify-center gap-2 transition-all shadow-soft"
          >
            <LayoutDashboard size={14} /> Return to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  const currentQ = mockQuiz.questions[currentIdx];
  const progressPercent = ((Object.keys(answers).length) / mockQuiz.questions.length) * 100;

  return (
    <div className="w-full h-screen flex flex-col bg-canvas overflow-hidden relative">
      
      {/* Top Header */}
      <header className="w-full border-b border-border bg-canvas/80 backdrop-blur-md px-6 py-4 flex items-center justify-between z-20 shrink-0">
        <div>
          <h1 className="text-xl font-black text-text-main uppercase tracking-tight">{mockQuiz.title}</h1>
          <div className="flex items-center gap-2 text-xs text-text-muted mt-1 uppercase font-bold tracking-wider">
            <span>{mockQuiz.subject}</span>
            <span className="w-1 h-1 rounded-full bg-border"></span>
            <span>{mockQuiz.teacher}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 text-text-main font-bold text-xs uppercase tracking-wider bg-surface border border-border px-4 py-2.5 rounded-full shadow-subtle">
            <Clock size={14} className="text-text-muted animate-pulse" />
            <span className="tabular-nums">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-surface-raised shrink-0">
        <motion.div 
          className="h-full bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative pb-24 lg:pb-0">
        
        {/* Left/Center Area (Question) */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center">
          <div className="w-full max-w-3xl mt-4 mb-24 lg:mb-32">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-full bg-canvas/95 dark:bg-zinc-900/60 border border-border rounded-[2rem] p-8 md:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden"
              >
                {/* Inner card subtle top glow */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

                <div className="flex items-center gap-3 mb-8">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-border text-text-main font-bold text-xs">
                    {currentIdx + 1}
                  </span>
                  <span className="text-text-muted font-bold tracking-widest text-[10px] uppercase">
                    Question {currentIdx + 1} of {mockQuiz.questions.length}
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-black text-text-main leading-relaxed mb-10 uppercase tracking-tight">
                  {currentQ.question}
                </h2>

                <div className="space-y-4">
                  {currentQ.options.map((opt, i) => {
                    const isSelected = answers[currentIdx] === opt;
                    return (
                      <button
                        key={i}
                        onClick={() => handleSelect(opt)}
                        className={`w-full text-left p-6 rounded-[1.5rem] border transition-all duration-200 group flex items-center justify-between ${
                          isSelected 
                            ? 'bg-surface border-accent shadow-subtle' 
                            : 'bg-canvas border-border hover:border-text-muted hover:shadow-subtle'
                        }`}
                      >
                        <span className={`text-xs font-bold uppercase tracking-wider leading-relaxed ${isSelected ? 'text-text-main font-black' : 'text-text-muted group-hover:text-text-main'}`}>
                          {opt}
                        </span>
                        {isSelected && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <CheckCircle2 size={20} className="text-accent" />
                          </motion.div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>

        {/* Right Sidebar (Desktop only) */}
        <div className="hidden lg:flex w-80 border-l border-border bg-canvas/95 dark:bg-zinc-900/60 backdrop-blur-xl p-8 flex-col overflow-y-auto shrink-0 z-10 relative">
          {/* Inner card subtle top glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          
          <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-6">Quiz Overview</h3>
          <div className="grid grid-cols-4 gap-3 relative z-10">
            {mockQuiz.questions.map((_, i) => {
              const isAnswered = answers[i] !== undefined;
              const isCurrent = currentIdx === i;
              
              return (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`
                    w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xs transition-all duration-200
                    ${isCurrent ? 'bg-accent text-canvas shadow-soft' : ''}
                    ${!isCurrent && isAnswered ? 'bg-surface text-text-main border border-border shadow-subtle' : ''}
                    ${!isCurrent && !isAnswered ? 'bg-canvas border border-border text-text-muted hover:bg-surface' : ''}
                  `}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          
          <div className="mt-auto pt-8 flex flex-col gap-4 relative z-10">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-text-muted">
              <div className="w-3.5 h-3.5 rounded-full bg-surface border border-border shadow-subtle"></div>
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-text-muted">
              <div className="w-3.5 h-3.5 rounded-full bg-canvas border border-border"></div>
              <span>Unanswered</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute lg:fixed bottom-0 left-0 right-0 lg:right-80 bg-canvas/90 backdrop-blur-md border-t border-border p-6 flex justify-center z-30">
          <div className="w-full max-w-3xl flex justify-between items-center px-4">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all text-text-muted hover:text-text-main bg-surface border border-border shadow-subtle disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            
            {currentIdx === mockQuiz.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < mockQuiz.questions.length}
                className="px-8 py-3 bg-accent hover:opacity-90 text-canvas font-bold text-xs uppercase tracking-wider rounded-full flex items-center gap-2 transition-all shadow-soft disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Quiz <CheckCircle2 size={16} />
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-surface hover:bg-surface-raised text-text-main font-bold text-xs uppercase tracking-wider rounded-full flex items-center gap-2 transition-all border border-border shadow-subtle"
              >
                Next <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default QuizAttempt;
