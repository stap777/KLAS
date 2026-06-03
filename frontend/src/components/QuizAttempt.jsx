import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, Award, LayoutDashboard } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchQuiz, submitAttempt } from '../services/api';
import { useAuth } from '../context/AuthContext';

const QuizAttempt = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [quiz, setQuiz] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [loading, setLoading] = useState(true);

  // FETCH QUIZ
  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const data = await fetchQuiz(id);
        setQuiz(data);
      } catch (err) {
        console.error("Failed to load quiz", err);
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [id]);

  // TIMER
  useEffect(() => {
    if (isSubmitted || !quiz) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, quiz]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (option) => {
    setAnswers(prev => ({ ...prev, [currentIdx]: option }));
  };

  const handleNext = () => {
    if (currentIdx < (quiz?.questions?.length || 0) - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!quiz) return;
    
    const correctCount = quiz.questions.filter((q, i) => q.answer === answers[i]).length;
    const total = quiz.questions.length;
    const percentage = Math.round((correctCount / total) * 100);

    await submitAttempt(id, {
      score: percentage,
      correctCount,
      total
    }, user);

    setIsSubmitted(true);
  };

  if (loading || authLoading) return (
    <div className="w-full h-screen flex items-center justify-center bg-canvas">
      <div className="w-10 h-10 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
    </div>
  );

  if (!quiz) return (
    <div className="w-full h-screen flex items-center justify-center bg-canvas text-text-muted">
      Quiz not found
    </div>
  );

  if (isSubmitted) {
    const correctCount = quiz.questions.filter((q, i) => q.answer === answers[i]).length;
    const total = quiz.questions.length;
    const percentage = Math.round((correctCount / total) * 100);

    return (
      <div className="w-full h-screen flex items-center justify-center bg-canvas p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-surface border border-border rounded-[2rem] p-10 flex flex-col items-center text-center shadow-soft"
        >
          <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
            <Award size={40} />
          </div>
          <h2 className="text-3xl font-semibold text-text-main mb-2">Quiz Completed</h2>
          <p className="text-text-muted mb-8">You've successfully finished the assessment.</p>
          <div className="w-full bg-surface-raised rounded-2xl p-6 mb-8 flex justify-between items-center">
            <div className="flex flex-col items-start">
              <span className="text-sm text-text-muted font-medium mb-1">Final Score</span>
              <span className="text-3xl font-bold text-text-main">{percentage}%</span>
            </div>
            <div className="h-12 w-[1px] bg-border"></div>
            <div className="flex flex-col items-end">
              <span className="text-sm text-text-muted font-medium mb-1">Correct Answers</span>
              <span className="text-xl font-semibold text-text-main">{correctCount} / {total}</span>
            </div>
          </div>
          <button
            onClick={() => navigate('/student')}
            className="w-full py-4 bg-accent text-canvas font-medium rounded-xl flex items-center justify-center gap-2"
          >
            <LayoutDashboard size={18} />
            Return to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  const currentQ = quiz.questions[currentIdx] || { question: '', options: [] };
  const progressPercent = (Object.keys(answers).length / quiz.questions.length) * 100;

  return (
    <div className="w-full h-screen flex flex-col bg-canvas overflow-hidden">
      <header className="w-full border-b border-border bg-canvas px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text-main">{quiz.title}</h1>
          <div className="flex items-center gap-2 text-sm text-text-muted mt-1">
            <span>{quiz.subject}</span>
            <span>•</span>
            <span>{quiz.createdBy?.name || 'Teacher'}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-text-main font-medium bg-surface-raised px-4 py-2 rounded-lg">
          <Clock size={16} />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </header>

      <div className="w-full h-1 bg-surface-raised">
        <motion.div
          className="h-full bg-text-main"
          animate={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl bg-surface border border-border rounded-[2rem] p-10">
          <div className="mb-8">
            <span className="text-text-muted text-sm uppercase">
              Question {currentIdx + 1} of {quiz.questions.length}
            </span>
          </div>
          <h2 className="text-3xl font-medium text-text-main mb-10">{currentQ.question}</h2>
          <div className="space-y-4">
            {currentQ.options.map((opt, i) => {
              const isSelected = answers[currentIdx] === opt;
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(opt)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected ? 'bg-surface-elevated border-text-main' : 'bg-canvas border-border'
                  }`}
                >
                  <span className="text-lg">{opt}</span>
                  {isSelected && <CheckCircle2 size={22} />}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between mt-10">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="px-6 py-3 rounded-xl text-text-muted disabled:opacity-30 flex items-center gap-2"
            >
              <ChevronLeft size={18} />
              Previous
            </button>
            {currentIdx === quiz.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-accent text-canvas rounded-xl flex items-center gap-2"
              >
                Submit
                <CheckCircle2 size={18} />
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-surface-raised rounded-xl flex items-center gap-2"
              >
                Next
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizAttempt;