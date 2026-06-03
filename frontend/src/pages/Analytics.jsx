import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Award, 
  Activity, 
  Target, 
  Calendar,
  ArrowUpRight,
  TrendingUp,
  MoreHorizontal
} from 'lucide-react';
import { 
  AreaChart, Area, 
  BarChart, Bar, 
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { fetchQuizzes, fetchAttempts } from '../services/api';

const Analytics = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAnalyticsData = async () => {
      try {
        const [quizzesData, attemptsData] = await Promise.all([
          fetchQuizzes(),
          fetchAttempts()
        ]);
        setQuizzes(quizzesData || []);
        setAttempts(attemptsData || []);
      } catch (err) {
        console.error("Failed to load analytics", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadAnalyticsData();
  }, []);

  const analyticsData = useMemo(() => {
    // 1. Calculate Metrics
    const totalStudents = new Set(attempts.map(a => a.userId)).size;
    const totalQuizzes = quizzes.length;
    
    // Average Score
    const averageScoreVal = attempts.length > 0 
      ? (attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length)
      : 0;
    const averageScore = averageScoreVal.toFixed(1) + '%';
    
    // Completion Rate (quizzes attempted out of total quizzes)
    const uniqueQuizzesAttempted = new Set(attempts.map(a => a.quizId)).size;
    const completionRateVal = totalQuizzes > 0 
      ? (uniqueQuizzesAttempted / totalQuizzes) * 100 
      : 0;
    const completionRate = completionRateVal.toFixed(1) + '%';
    
    // Active Courses/Topics
    const activeTopicsCount = totalQuizzes > 0 
      ? new Set(quizzes.map(q => q.title.split(' ')[0])).size 
      : 0;
    
    // Participation (Average quizzes per active student)
    const participationVal = totalStudents > 0 
      ? (attempts.length / totalStudents) * 100 
      : 0;
    const participation = participationVal.toFixed(0) + '%';

    // 2. Weekly Participation (Last 7 Days)
    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      const dateStr = date.toISOString().split('T')[0];
      const count = attempts.filter(a => {
        if (!a.submittedAt) return false;
        return a.submittedAt.split('T')[0] === dateStr;
      }).length;
      weeklyData.push({ day: dayName, attempts: count });
    }

    // 3. Score Distribution
    let excellent = 0, good = 0, average = 0, belowAvg = 0;
    attempts.forEach(a => {
      if (a.score >= 90) excellent++;
      else if (a.score >= 75) good++;
      else if (a.score >= 60) average++;
      else belowAvg++;
    });
    const totalAttempts = attempts.length || 1;
    const distributionData = [
      { name: 'Excellent (90-100)', value: Math.round((excellent / totalAttempts) * 100), color: '#10b981' },
      { name: 'Good (75-89)', value: Math.round((good / totalAttempts) * 100), color: '#3b82f6' },
      { name: 'Average (60-74)', value: Math.round((average / totalAttempts) * 100), color: '#f59e0b' },
      { name: 'Below Avg (<60)', value: Math.round((belowAvg / totalAttempts) * 100), color: '#ef4444' },
    ];

    // 4. Subject-wise Mastery (Average score per quiz)
    const subjectData = quizzes.map(q => {
      const quizAttempts = attempts.filter(a => String(a.quizId) === String(q.id));
      const avgScore = quizAttempts.length > 0 
        ? Math.round(quizAttempts.reduce((sum, a) => sum + a.score, 0) / quizAttempts.length)
        : 0;
      
      const shortTitle = q.title.replace(' Quiz', '');
      const subject = shortTitle.length > 15 ? shortTitle.substring(0, 12) + '...' : shortTitle;
      return { subject, score: avgScore };
    });

    // 5. Recent Student Activity
    const recentActivity = [...attempts]
      .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
      .slice(0, 5)
      .map(a => {
        const quiz = quizzes.find(q => String(q.id) === String(a.quizId));
        const timeDiff = new Date() - new Date(a.submittedAt);
        const minutes = Math.floor(timeDiff / 60000);
        let timeStr = 'Just now';
        if (minutes > 0) {
          if (minutes < 60) {
            timeStr = `${minutes}m ago`;
          } else {
            const hours = Math.floor(minutes / 60);
            if (hours < 24) {
              timeStr = `${hours}h ago`;
            } else {
              timeStr = new Date(a.submittedAt).toLocaleDateString();
            }
          }
        }
        return {
          id: `${a.userId}-${a.quizId}-${a.submittedAt}`,
          name: a.userName || 'Anonymous',
          quiz: quiz ? quiz.title : 'Deleted Quiz',
          score: a.score,
          time: timeStr,
          status: a.score >= 50 ? 'Passed' : 'Failed'
        };
      });

    // 6. Top Performers
    const studentMap = {};
    attempts.forEach(a => {
      const key = a.userId;
      if (!studentMap[key]) {
        studentMap[key] = {
          name: a.userName || 'Anonymous',
          totalScore: 0,
          count: 0,
          initials: (a.userName || 'A').split(' ').map(n => n[0]).join('').toUpperCase()
        };
      }
      studentMap[key].totalScore += a.score;
      studentMap[key].count += 1;
    });

    const topPerformers = Object.values(studentMap)
      .map((s, idx) => ({
        id: idx + 1,
        name: s.name,
        score: parseFloat((s.totalScore / s.count).toFixed(1)),
        quizzes: s.count,
        initials: s.initials.substring(0, 2)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    return {
      metrics: [
        { label: 'Total Students', value: totalStudents.toLocaleString(), trend: '+12%', icon: <Users size={20} /> },
        { label: 'Total Quizzes', value: totalQuizzes.toLocaleString(), trend: '+4%', icon: <BookOpen size={20} /> },
        { label: 'Average Score', value: averageScore, trend: '+2%', icon: <Award size={20} /> },
        { label: 'Completion Rate', value: completionRate, trend: '+1%', icon: <Target size={20} /> },
        { label: 'Active Topics', value: activeTopicsCount.toString(), trend: '+2', icon: <Activity size={20} /> },
        { label: 'Participation', value: participation, trend: '+5%', icon: <Calendar size={20} /> },
      ],
      weeklyData,
      distributionData,
      subjectData,
      recentActivity,
      topPerformers
    };
  }, [quizzes, attempts]);

  const finalDistributionData = useMemo(() => {
    const active = analyticsData.distributionData.filter(d => d.value > 0);
    return active.length > 0 ? active : [{ name: 'No Attempts', value: 100, color: 'rgba(255, 255, 255, 0.1)' }];
  }, [analyticsData.distributionData]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[80vh]">
        <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 text-red-500 min-h-[80vh]">
        <p className="text-xl font-semibold mb-2">Failed to load analytics data</p>
        <p className="text-sm opacity-70 mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-6 py-2.5 rounded-xl bg-accent text-white font-medium hover:bg-accent/90 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-canvas overflow-y-auto custom-scrollbar relative">
      {/* BACKGROUND ACCENT */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-surface/50 to-transparent pointer-events-none" />

      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-8 py-16 relative z-10"
      >
        {/* HERO SECTION */}
        <motion.section variants={itemVariants} className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">Intelligence Hub</span>
          </div>
          <h1 className="text-5xl font-black text-text-main uppercase tracking-tight mb-4">Analytics</h1>
          <p className="text-sm text-text-muted max-w-2xl leading-relaxed">
            Uncover learning patterns and track academic performance across your entire workspace with data-driven insights.
          </p>
        </motion.section>

        {/* METRICS GRID */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 mb-16">
          {analyticsData.metrics.map((m, i) => (
            <div 
              key={i} 
              className="card-base p-6 hover:border-accent/40 relative overflow-hidden transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-text-muted border border-border group-hover:text-accent group-hover:border-accent/20 transition-colors">
                  {m.icon}
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-500/5 px-2 py-0.5 rounded-full">
                  {m.trend}
                  <TrendingUp size={10} />
                </div>
              </div>
              <h3 className="text-text-muted text-[10px] font-bold uppercase tracking-wider mb-1">{m.label}</h3>
              <p className="text-2xl font-black text-text-main tracking-tight tabular-nums">{m.value}</p>
            </div>
          ))}
        </motion.section>

        {/* CHARTS SECTION */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* LINE CHART */}
          <div className="lg:col-span-2 card-base p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-sm font-extrabold text-text-main uppercase tracking-wider">Weekly Participation</h3>
                <p className="text-xs text-text-muted">Volume of quiz attempts over the last 7 days</p>
              </div>
              <button className="p-2 hover:bg-canvas/50 rounded-lg text-text-muted transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.weeklyData}>
                  <defs>
                    <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} 
                    allowDecimals={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--color-surface)', 
                      borderColor: 'var(--color-border)',
                      borderRadius: '12px',
                      boxShadow: 'var(--shadow-soft)',
                      border: 'none'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="attempts" 
                    stroke="var(--color-accent)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorAttempts)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* PIE CHART */}
          <div className="card-base p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
            <h3 className="text-sm font-extrabold text-text-main uppercase tracking-wider mb-2">Score Distribution</h3>
            <p className="text-xs text-text-muted mb-8">Performance breakdown by grade tiers</p>
            <div className="h-[240px] w-full mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={finalDistributionData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {finalDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || '#3b82f6'} opacity={0.8} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {analyticsData.distributionData.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-text-muted">{d.name}</span>
                  </div>
                  <span className="font-semibold text-text-main">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* BAR CHART */}
          <div className="lg:col-span-3 card-base p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
            <h3 className="text-sm font-extrabold text-text-main uppercase tracking-wider mb-8">Subject-wise Mastery</h3>
            <div className="h-[300px] w-full">
              {analyticsData.subjectData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsData.subjectData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
                    <XAxis 
                      dataKey="subject" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} 
                      domain={[0, 100]}
                    />
                    <Tooltip 
                      cursor={{ fill: 'var(--color-surface-raised)', opacity: 0.4 }}
                      contentStyle={{ 
                        backgroundColor: 'var(--color-surface)', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: 'var(--shadow-soft)'
                      }}
                    />
                    <Bar 
                      dataKey="score" 
                      fill="var(--color-accent)" 
                      radius={[6, 6, 0, 0]} 
                      barSize={40}
                      opacity={0.7}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center border border-dashed border-border rounded-2xl bg-canvas/30">
                  <p className="text-text-muted text-sm">No quiz scores available yet</p>
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* RECENT ACTIVITY & TOP PERFORMERS */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ACTIVITY PANEL */}
          <div className="lg:col-span-2 card-base bg-surface/20 border-border/30 overflow-hidden">
            <div className="px-8 py-6 border-b border-border/30 flex items-center justify-between">
              <h3 className="font-semibold text-text-main">Recent Student Activity</h3>
            </div>
            <div className="divide-y divide-border/30">
              {analyticsData.recentActivity.length > 0 ? (
                analyticsData.recentActivity.map((a) => (
                  <div key={a.id} className="px-8 py-5 flex items-center justify-between hover:bg-canvas/40 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-surface-raised flex items-center justify-center text-xs font-bold text-text-muted">
                        {a.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-text-main group-hover:text-accent transition-colors">{a.name}</h4>
                        <p className="text-xs text-text-muted">{a.quiz}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-text-main">{a.score}%</span>
                      <p className="text-[10px] text-text-muted uppercase tracking-tighter">{a.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-text-muted text-sm">
                  No student activity recorded yet
                </div>
              )}
            </div>
          </div>

          {/* TOP PERFORMERS */}
          <div className="card-base bg-surface/20 border-border/30 flex flex-col">
            <div className="px-8 py-6 border-b border-border/30">
              <h3 className="font-semibold text-text-main">Top Performers</h3>
            </div>
            <div className="p-4 space-y-3 flex-1">
              {analyticsData.topPerformers.length > 0 ? (
                analyticsData.topPerformers.map((p, i) => (
                  <div key={p.id} className="p-4 bg-canvas/40 border border-border/30 rounded-2xl flex items-center justify-between group hover:border-accent/20 transition-all">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold ${
                        i === 0 ? 'bg-amber-500/10 text-amber-500' : 
                        i === 1 ? 'bg-slate-400/10 text-slate-500' : 'bg-orange-500/10 text-orange-600'
                      }`}>
                        {p.initials}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-text-main">{p.name}</h4>
                        <p className="text-[10px] text-text-muted uppercase tracking-widest">{p.quizzes} Quizzes</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-accent font-bold text-sm">
                        <ArrowUpRight size={14} />
                        {p.score}%
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-text-muted text-sm border border-dashed border-border rounded-2xl bg-canvas/20">
                  No top performers yet
                </div>
              )}
              
              <div className="mt-6 p-6 bg-accent/[0.03] rounded-3xl border border-accent/5">
                <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">System Highlight</h4>
                <p className="text-xs text-text-muted leading-relaxed italic">
                  {attempts.length > 0 
                    ? `"Recent student engagements show active participation with an average score of ${analyticsData.metrics[2].value}."`
                    : `"Workspace initialized. Generate quizzes and invite students to begin tracking academic progress."`
                  }
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </motion.main>

      {/* FOOTER PADDING */}
      <div className="h-20" />
    </div>
  );
};

export default Analytics;
