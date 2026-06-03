import React, { useState, useEffect } from 'react';
import QuizCard from './QuizCard';
import { fetchQuizzes, fetchUserProgress } from '../services/api';
import { useAuth } from '../context/AuthContext';

const QuizDashboard = () => {
  const { user } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [quizData, progressData] = await Promise.all([
          fetchQuizzes(),
          user ? fetchUserProgress(user.uid) : Promise.resolve({})
        ]);

        const now = new Date();
        const threeDaysAgo = new Date(now.getTime() - (3 * 24 * 60 * 60 * 1000));

        const mapped = quizData.map(q => {
          const progressInfo = progressData[q.id] || { progress: 0, status: 'none' };
          const createdAt = new Date(q.createdAt);
          
          let status = 'recent';
          if (progressInfo.status === 'attempted' || progressInfo.progress > 0) {
            status = 'attempted';
          } else if (createdAt < threeDaysAgo) {
            status = 'missed';
          }

          return {
            id: q.id,
            title: q.title,
            topic: q.subject || "General",
            teacher: q.createdBy?.name || "Teacher",
            dueDate: "Open",
            progress: progressInfo.progress || 0,
            status: status
          };
        });

        setQuizzes(mapped);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-red-500 text-center">
        <p className="text-lg font-semibold">Failed to load quizzes</p>
        <p className="text-sm opacity-70">{error}</p>
      </div>
    );
  }

  const renderRow = (title, filteredQuizzes) => (
    <div className="mb-10 last:mb-0">
      <div className="flex items-center justify-between mb-4 px-2">
        <h2 className="text-lg font-extrabold text-text-main uppercase tracking-wider flex items-center gap-2">
          {title}
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-surface border border-border text-text-muted">
            {filteredQuizzes.length}
          </span>
        </h2>
        <button className="text-xs text-accent font-bold uppercase tracking-wider hover:opacity-85">View All</button>
      </div>
      
      <div className="flex gap-6 overflow-x-auto pb-6 pt-1 px-2 -mx-2 custom-scrollbar snap-x">
        {filteredQuizzes.length > 0 ? (
          filteredQuizzes.map(quiz => (
            <div key={quiz.id} className="snap-start">
              <QuizCard {...quiz} />
            </div>
          ))
        ) : (
          <div className="w-full py-12 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-[2rem] bg-surface/30">
            <p className="text-text-muted text-sm">No quizzes in this category</p>
          </div>
        )}
      </div>
    </div>
  );

  const recent = quizzes.filter(q => q.status === 'recent').slice(0, 3);
  const attempted = quizzes.filter(q => q.status === 'attempted');
  const missed = quizzes.filter(q => q.status === 'missed').slice(0, 3);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto py-12 px-10">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-text-main uppercase tracking-tight mb-2">Workspace</h1>
          <p className="text-text-muted text-sm">Manage your learning and assessments</p>
        </div>

        <div className="space-y-12">
          {renderRow('Recent Assignments', recent)}
          {renderRow('Attempted Quizzes', attempted)}
          {renderRow('Missed Opportunities', missed)}
        </div>
      </div>
    </div>
  );
};

export default QuizDashboard;