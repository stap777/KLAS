import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Search, 
  Award, 
  Activity, 
  ArrowRight, 
  Loader2, 
  BookOpen, 
  TrendingUp, 
  X,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { fetchStudents } from '../services/api';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name'); // 'name', 'score', 'attempts'
  const [selectedStudent, setSelectedStudent] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 260, damping: 25 }
    }
  };

  useEffect(() => {
    fetchStudents()
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to fetch students list');
        setLoading(false);
      });
  }, []);

  // Compute overall class statistics
  const stats = useMemo(() => {
    if (students.length === 0) {
      return { total: 0, active: 0, classAvg: 0 };
    }
    const total = students.length;
    const active = students.filter(s => s.attemptsCount > 0).length;
    
    let totalScoreSum = 0;
    let studentsWithScores = 0;
    students.forEach(s => {
      if (s.attemptsCount > 0) {
        totalScoreSum += s.avgScore;
        studentsWithScores++;
      }
    });

    const classAvg = studentsWithScores > 0 ? Math.round(totalScoreSum / studentsWithScores) : 0;
    return { total, active, classAvg };
  }, [students]);

  // Search & Filter students list
  const filteredStudents = useMemo(() => {
    let list = [...students];

    // Filter by search query
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      list = list.filter(s => 
        s.name.toLowerCase().includes(q) || 
        s.email.toLowerCase().includes(q)
      );
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'score') {
        return b.avgScore - a.avgScore;
      } else if (sortBy === 'attempts') {
        return b.attemptsCount - a.attemptsCount;
      }
      return 0;
    });

    return list;
  }, [students, searchTerm, sortBy]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <Loader2 size={36} className="animate-spin text-accent" />
        <p className="text-text-muted text-sm font-medium">Gathering student records...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] gap-3 px-6 text-center">
        <div className="p-3 bg-red-50 text-red-500 rounded-2xl border border-red-100">
          <AlertCircle size={32} />
        </div>
        <h3 className="font-semibold text-lg text-text-main">Error Loading Students</h3>
        <p className="text-text-muted text-sm max-w-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto px-6 md:px-12 lg:px-24 py-8 relative transition-colors duration-300">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-text-main uppercase tracking-tight flex items-center gap-3">
          <Users className="text-accent" size={32} />
          Student Performance Roster
        </h1>
        <p className="text-text-muted mt-1 text-sm">
          Monitor your students' quiz participation, performance scores, and detailed progress metrics.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Students */}
        <div className="bg-canvas/95 dark:bg-zinc-900/60 border border-border p-6 rounded-[2rem] flex items-center justify-between transition-all hover:border-accent/40 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Total Students</span>
            <span className="text-3xl font-black text-text-main">{stats.total}</span>
          </div>
          <div className="p-3 bg-surface border border-border text-accent rounded-xl shadow-subtle">
            <Users size={20} />
          </div>
        </div>

        {/* Active Students */}
        <div className="bg-canvas/95 dark:bg-zinc-900/60 border border-border p-6 rounded-[2rem] flex items-center justify-between transition-all hover:border-accent/40 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Active Students</span>
            <span className="text-3xl font-black text-text-main">{stats.active}</span>
          </div>
          <div className="p-3 bg-surface border border-border text-accent rounded-xl shadow-subtle">
            <Activity size={20} />
          </div>
        </div>

        {/* Class Average */}
        <div className="bg-canvas/95 dark:bg-zinc-900/60 border border-border p-6 rounded-[2rem] flex items-center justify-between transition-all hover:border-accent/40 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Class Average</span>
            <span className="text-3xl font-black text-text-main">{stats.classAvg}%</span>
          </div>
          <div className="p-3 bg-surface border border-border text-accent rounded-xl shadow-subtle">
            <Award size={20} />
          </div>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search student by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-canvas border border-border rounded-xl focus:outline-none focus:border-accent text-xs transition-all text-text-main"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-end">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 bg-canvas border border-border rounded-xl text-xs font-bold uppercase tracking-wider text-text-muted focus:outline-none focus:border-accent"
          >
            <option value="name">Sort by: Name</option>
            <option value="score">Sort by: Average Score</option>
            <option value="attempts">Sort by: Attempts Count</option>
          </select>
        </div>
      </div>

      {/* Students List */}
      {filteredStudents.length === 0 ? (
        <div className="bg-surface border border-border rounded-[1.5rem] p-12 text-center text-text-muted text-sm">
          No students found matching your filters.
        </div>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredStudents.map(student => {
            const avatarSeed = encodeURIComponent(student.name);
            const avatarUrl = `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${avatarSeed}`;

            return (
              <motion.div
                key={student.uid}
                variants={cardVariants}
                layout
                whileHover={{ y: -6, boxShadow: "0 12px 24px -10px rgba(0, 0, 0, 0.04), 0 8px 16px -8px rgba(0, 0, 0, 0.04)" }}
                className="bg-canvas/95 dark:bg-zinc-900/60 border border-border p-6 rounded-[2rem] flex flex-col gap-5 relative overflow-hidden transition-all duration-300 hover:border-accent/40 shadow-2xl backdrop-blur-xl group hover:shadow-2xl hover:-translate-y-1"
              >
                {/* Inner card subtle top glow */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
                <div className="flex gap-4 items-center">
                  <img
                    src={avatarUrl}
                    alt={student.name}
                    className="w-12 h-12 rounded-full border border-border bg-canvas shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-text-main truncate text-base">{student.name}</h3>
                    <p className="text-xs text-text-muted truncate">{student.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-border/60 pt-4">
                  <div>
                    <span className="text-[10px] text-text-muted uppercase tracking-wider block">Average Score</span>
                    <span className={`text-lg font-bold ${student.attemptsCount > 0 ? 'text-accent' : 'text-text-muted'}`}>
                      {student.attemptsCount > 0 ? `${student.avgScore}%` : 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-text-muted uppercase tracking-wider block">Quizzes Taken</span>
                    <span className="text-lg font-bold text-text-main">{student.attemptsCount}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedStudent(student)}
                  className="w-full mt-2 py-3 bg-surface border border-border hover:border-accent text-accent hover:bg-surface-elevated text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  View Attempts Record
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Details Side-Drawer */}
      <AnimatePresence>
        {selectedStudent && (
          <>
            {/* Overlay Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStudent(null)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Slide-out Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-surface border-l border-border z-50 p-8 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/7.x/fun-emoji/svg?seed=${encodeURIComponent(selectedStudent.name)}`}
                    alt={selectedStudent.name}
                    className="w-10 h-10 rounded-full border border-border bg-canvas"
                  />
                  <div>
                    <h2 className="text-xl font-bold text-text-main">{selectedStudent.name}</h2>
                    <p className="text-xs text-text-muted">{selectedStudent.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="p-2 hover:bg-surface-raised border border-border hover:border-accent text-text-muted hover:text-accent rounded-xl transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Quick Info Box */}
              <div className="grid grid-cols-2 gap-4 bg-surface-raised border border-border rounded-2xl p-4 mb-6">
                <div>
                  <span className="text-[10px] text-text-muted uppercase tracking-wider block">Average Grade</span>
                  <span className="text-xl font-bold text-accent">
                    {selectedStudent.attemptsCount > 0 ? `${selectedStudent.avgScore}%` : 'N/A'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-text-muted uppercase tracking-wider block">Total Attempts</span>
                  <span className="text-xl font-bold text-text-main">{selectedStudent.attemptsCount}</span>
                </div>
              </div>

              {/* Attempts Feed */}
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-4">
                <h3 className="text-xs font-semibold uppercase text-text-muted tracking-wider mb-1">Attempt History</h3>
                
                {selectedStudent.attempts.length === 0 ? (
                  <div className="text-center py-12 text-text-muted text-xs border border-dashed border-border rounded-2xl">
                    No quizzes attempted yet.
                  </div>
                ) : (
                  selectedStudent.attempts
                    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
                    .map((attempt, index) => {
                      const percentage = attempt.score;
                      let badgeBg = 'bg-red-50 text-red-600 border-red-100';
                      if (percentage >= 80) badgeBg = 'bg-green-50 text-green-600 border-green-100';
                      else if (percentage >= 50) badgeBg = 'bg-yellow-50 text-yellow-600 border-yellow-100';

                      return (
                        <div
                          key={index}
                          className="bg-surface border border-border p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-accent transition-colors"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] text-text-muted font-mono block mb-1">
                              Quiz ID: {attempt.quizId}
                            </span>
                            {/* We don't have the quiz title in attempts, so we display standard placeholder or format */}
                            <h4 className="font-semibold text-text-main text-sm truncate flex items-center gap-1.5">
                              <BookOpen size={14} className="text-accent" />
                              Attempt #{selectedStudent.attempts.length - index}
                            </h4>
                            <span className="text-xs text-text-muted flex items-center gap-1.5 mt-1">
                              <Calendar size={12} />
                              {new Date(attempt.submittedAt).toLocaleDateString(undefined, {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>

                          <div className="flex sm:flex-col items-end gap-2 shrink-0">
                            <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${badgeBg}`}>
                              {percentage}%
                            </span>
                            <span className="text-[10px] text-text-muted font-medium">
                              {attempt.correctCount} / {attempt.total} Correct
                            </span>
                          </div>
                        </div>
                      );
                    })
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Students;
