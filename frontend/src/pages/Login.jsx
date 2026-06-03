import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import KlasLogo from '../components/KlasLogo';
import { 
  Moon, 
  Sun, 
  User, 
  Mail, 
  Lock, 
  UserCircle,
  HelpCircle,
  Activity,
  Award,
  BookOpen,
  ArrowRight,
  Cpu,
  Terminal,
  PlayCircle,
  CheckCircle,
  Layers,
  ArrowDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Login = ({ isDark, defaultTab = 'login' }) => {
  const { user, login, signup, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Tab State
  const [activeTab, setActiveTab] = useState(defaultTab);

  // Form Fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto Redirect if logged in
  useEffect(() => {
    if (!loading && user) {
      if (user.role === 'teacher') {
        navigate('/teacher');
      } else {
        navigate('/student');
      }
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (location.pathname === '/signup') {
      setActiveTab('signup');
    } else {
      setActiveTab('login');
    }
  }, [location]);

  // Scroll to Auth Section Helper
  const scrollToAuth = () => {
    document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Submit Handlers
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const { user: loggedInUser } = await login(loginEmail, loginPassword);
      if (loggedInUser.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const { user: newUser } = await signup(
        signupData.email,
        signupData.password,
        signupData.role,
        signupData.name
      );
      if (newUser.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (loading) return null;

  return (
    <div className="w-full min-h-screen bg-canvas text-text-main flex flex-col items-center px-4 md:px-8 py-6 relative overflow-y-auto selection:bg-accent selection:text-canvas transition-colors duration-300">
      
      {/* HIGH-END MINIMALIST DARK FLOWER BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none opacity-[0.08] dark:opacity-30 invert dark:invert-0 mix-blend-multiply dark:mix-blend-screen scale-105 transition-all duration-300"
        style={{ backgroundImage: `url('/dark_flower_bg.png')` }}
      />
      
      {/* ANGULAR-STYLE GRADIENT MESH AND VIGNETTE */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-canvas via-transparent to-canvas pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-canvas via-transparent to-canvas pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[70%] h-[35%] bg-gradient-to-tr from-accent/5 to-accent/5 rounded-full blur-[140px] pointer-events-none" />

      {/* HEADER SECTION (Angular-inspired sleek top bar) */}
      <header className="w-full flex justify-between items-center py-4 border-b border-border relative z-10 mb-16 px-4 md:px-12">
        <KlasLogo isDark={isDark} />
        
        <div className="flex items-center gap-4">

          
          {/* Angular style CTA button */}
          <button
            onClick={scrollToAuth}
            className="px-5 py-2.5 text-xs font-bold bg-accent text-canvas hover:opacity-90 rounded-full transition-all flex items-center gap-1.5 shadow-soft"
          >
            Jump In
            <ArrowRight size={13} />
          </button>
        </div>
      </header>

      {/* MAIN VERTICAL CONTENT FLOW */}
      <main className="w-full flex flex-col items-center gap-32 relative z-10 pb-24 px-4 md:px-12">
        
        {/* SECTION 1: HERO SECTION */}
        <section className="w-full flex flex-col items-center text-center pt-8">
          
          {/* Angular style pill badge */}
          <div className="px-4 py-1.5 rounded-full text-[10px] font-semibold bg-surface border border-border uppercase tracking-widest inline-flex items-center gap-2 mb-6 shadow-subtle text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Core version 1.0.21
          </div>

          {/* Heading with elegant gradient */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-[1.05] max-w-4xl bg-gradient-to-r from-text-main via-text-main to-text-muted bg-clip-text text-transparent">
            The AI-Powered Assessment Workspace
          </h1>
          
          <p className="text-xs sm:text-sm md:text-base text-text-muted mt-6 max-w-2xl leading-relaxed">
            Generate custom multi-subject quizzes, track performance in real-time, and gamify the classroom in one unified platform.
          </p>

          {/* Interactive Button Actions */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button
              onClick={scrollToAuth}
              className="px-6 py-3 text-xs font-bold bg-accent text-canvas hover:opacity-90 rounded-full transition-all flex items-center gap-2 shadow-soft"
            >
              Get Started Free
              <ArrowRight size={14} />
            </button>
            <button
              onClick={() => document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 text-xs font-bold bg-surface hover:bg-surface-raised border border-border rounded-full transition-all text-text-main flex items-center gap-1.5 shadow-subtle"
            >
              Explore Features
              <ArrowDown size={14} className="text-text-muted animate-bounce" />
            </button>
          </div>

          {/* 3D Tilted Mockup Showcase */}
          <div className="relative w-full max-w-lg h-[340px] flex items-center justify-center overflow-visible mt-16">
            
            {/* Plate 1: Analytics */}
            <motion.div 
              className="absolute w-52 p-4 bg-surface border border-border rounded-2xl shadow-2xl z-10 origin-bottom-left cursor-pointer backdrop-blur-md"
              style={{ transform: "rotate(-8deg) translate(-75px, -20px)" }}
              whileHover={{ transform: "rotate(-2deg) translate(-45px, -15px)", zIndex: 30 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-[9px] uppercase font-bold tracking-wider text-text-muted flex items-center gap-1">
                  <Activity size={10} className="text-text-main" />
                  Analytics
                </span>
                <span className="text-[8px] text-green-500 font-bold bg-green-500/10 px-1.5 py-0.5 rounded">Active</span>
              </div>
              <div className="text-2xl font-black text-text-main tabular-nums text-left">92.4%</div>
              <span className="text-[9px] text-text-muted block mt-0.5 text-left">Class Accuracy Indicator</span>
              <div className="w-full bg-surface-raised h-1 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-accent h-full w-[92.4%]" />
              </div>
            </motion.div>

            {/* Plate 2: AI Quiz Question */}
            <motion.div 
              className="absolute w-64 p-5 bg-surface-raised border border-border rounded-2xl shadow-2xl z-20 origin-bottom-right cursor-pointer backdrop-blur-md"
              style={{ transform: "rotate(6deg) translate(60px, 10px)" }}
              whileHover={{ transform: "rotate(0deg) translate(30px, 5px)", scale: 1.02, zIndex: 30 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-[9px] uppercase font-bold tracking-wider text-text-muted flex items-center gap-1">
                  <BookOpen size={10} className="text-text-main" />
                  Quiz Engine
                </span>
                <span className="text-[8px] font-mono text-text-muted">ID: 0x44</span>
              </div>
              <h4 className="font-bold text-text-main text-[11px] leading-snug mb-2.5 text-left">Which vector space is used for antigravity calculations?</h4>
              <div className="space-y-1.5 text-left">
                <div className="p-2 rounded bg-surface border border-border text-[9px] font-medium text-text-muted">A. Aerodynamic Euclidean</div>
                <div className="p-2 rounded bg-accent text-canvas text-[9px] font-bold flex justify-between items-center">
                  <span>B. Non-Relativistic Hilbert</span>
                  <span className="text-[8px] px-1 py-0.2 bg-canvas/20 rounded">Correct</span>
                </div>
              </div>
            </motion.div>

            {/* Plate 3: Rankings Leaderboard */}
            <motion.div 
              className="absolute w-52 p-4 bg-surface border border-border rounded-2xl shadow-2xl z-25 origin-center cursor-pointer backdrop-blur-md"
              style={{ transform: "rotate(-3deg) translate(-20px, 125px)" }}
              whileHover={{ transform: "rotate(0deg) translate(-10px, 100px)", scale: 1.04, zIndex: 30 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-[9px] font-extrabold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                  <Award size={10} className="text-text-main animate-pulse" />
                  Roster Live
                </h4>
                <span className="text-[8px] font-bold text-text-main">TOP 2</span>
              </div>
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-black text-text-main w-3">#1</span>
                  <div className="w-5 h-5 rounded-full bg-surface-raised flex items-center justify-center text-[10px]">👤</div>
                  <span className="text-[9px] font-medium text-text-main flex-1 truncate">Elena Rostova</span>
                  <span className="text-[9px] font-extrabold text-text-main">98%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-black text-text-muted w-3">#2</span>
                  <div className="w-5 h-5 rounded-full bg-surface-raised flex items-center justify-center text-[10px]">👤</div>
                  <span className="text-[9px] font-medium text-text-main flex-1 truncate">Marcus Cole</span>
                  <span className="text-[9px] font-extrabold text-text-main">95%</span>
                </div>
              </div>
            </motion.div>

          </div>

        </section>

        {/* SECTION 2: PRODUCT FEATURES & CAPABILITIES */}
        <section id="features-section" className="w-full pt-16 flex flex-col items-center">
          
          <div className="text-center max-w-lg mb-16">
            <h2 className="text-3xl font-black text-text-main tracking-tight uppercase mb-3">
              Capabilities Suite
            </h2>
            <p className="text-xs text-text-muted leading-relaxed">
              Explore the advanced features powering Klas Pro assessment workspace layouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            
            {/* Feature 1 */}
            <div className="bg-surface/50 border border-border p-6 rounded-2xl hover:border-accent transition-colors duration-300 text-left flex flex-col justify-between backdrop-blur-sm">
              <div>
                <div className="w-8 h-8 rounded-xl bg-surface-raised text-text-main flex items-center justify-center mb-4">
                  <Cpu size={16} />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-text-main mb-2">
                  Gemini Generation
                </h3>
                <p className="text-[11px] text-text-muted leading-relaxed">
                  Decoupled LLM algorithms transform any lecture topic, article text, or upload prompt into structured JSON questions instantly.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border text-[9px] font-mono text-text-muted flex items-center justify-between">
                <span>Model Engine: Gemini Pro</span>
                <span className="text-text-main font-bold uppercase">SDK Integrated</span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-surface/50 border border-border p-6 rounded-2xl hover:border-accent transition-colors duration-300 text-left flex flex-col justify-between backdrop-blur-sm">
              <div>
                <div className="w-8 h-8 rounded-xl bg-surface-raised text-text-main flex items-center justify-center mb-4">
                  <Activity size={16} />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-text-main mb-2">
                  Visual Diagnostics
                </h3>
                <p className="text-[11px] text-text-muted leading-relaxed">
                  Analyze average quiz participation, core grade metrics, and individual accuracy levels to pinpoint training gaps.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border text-[9px] font-mono text-text-muted flex items-center justify-between">
                <span>Analytics: Real-Time</span>
                <span className="text-text-main font-bold uppercase">Live Aggregates</span>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-surface/50 border border-border p-6 rounded-2xl hover:border-accent transition-colors duration-300 text-left flex flex-col justify-between backdrop-blur-sm">
              <div>
                <div className="w-8 h-8 rounded-xl bg-surface-raised text-text-main flex items-center justify-center mb-4">
                  <Award size={16} />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-text-main mb-2">
                  Roster gamification
                </h3>
                <p className="text-[11px] text-text-muted leading-relaxed">
                  Drive student involvement using aggregated performance ratings, custom DiceBear profile avatars, and ranks.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border text-[9px] font-mono text-text-muted flex items-center justify-between">
                <span>Leaderboards: Active</span>
                <span className="text-text-main font-bold uppercase">Dynamic Rankings</span>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 3: HOW TO USE */}
        <section className="w-full pt-16 flex flex-col items-center">
          
          <div className="text-center max-w-lg mb-16">
            <h2 className="text-3xl font-black text-text-main tracking-tight uppercase mb-3">
              How To Use
            </h2>
            <p className="text-xs text-text-muted leading-relaxed">
              Initiate assessment routines in three simple stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full relative">
            
            {/* Step 1 */}
            <div className="bg-surface/30 border border-border p-6 rounded-2xl text-left relative backdrop-blur-sm">
              <span className="absolute -top-3.5 right-6 px-2.5 py-0.5 rounded-full text-[9px] font-mono bg-surface-raised text-text-main border border-border">
                Stage 01
              </span>
              <h3 className="text-sm font-extrabold uppercase text-text-main mb-3 flex items-center gap-1.5">
                <Layers size={14} className="text-text-main" />
                Configure Session
              </h3>
              <p className="text-[11px] text-text-muted leading-relaxed">
                As a teacher, load custom prompts or document segments. Define specific question count metrics and launch the assessment instantly.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-surface/30 border border-border p-6 rounded-2xl text-left relative backdrop-blur-sm">
              <span className="absolute -top-3.5 right-6 px-2.5 py-0.5 rounded-full text-[9px] font-mono bg-surface-raised text-text-main border border-border">
                Stage 02
              </span>
              <h3 className="text-sm font-extrabold uppercase text-text-main mb-3 flex items-center gap-1.5">
                <PlayCircle size={14} className="text-text-main" />
                Submit Attempts
              </h3>
              <p className="text-[11px] text-text-muted leading-relaxed">
                Students access published sessions directly from their console dashboards, take the timed assessment, and submit their responses.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-surface/30 border border-border p-6 rounded-2xl text-left relative backdrop-blur-sm">
              <span className="absolute -top-3.5 right-6 px-2.5 py-0.5 rounded-full text-[9px] font-mono bg-surface-raised text-text-main border border-border">
                Stage 03
              </span>
              <h3 className="text-sm font-extrabold uppercase text-text-main mb-3 flex items-center gap-1.5">
                <CheckCircle size={14} className="text-text-main" />
                Insights Aggregation
              </h3>
              <p className="text-[11px] text-text-muted leading-relaxed">
                Grades process immediately. The backend computes score rates, compiles records, updates weekly analytics charts, and updates leaderboards.
              </p>
            </div>

          </div>
        </section>

        {/* SECTION 4: SYSTEM ARCHITECTURE */}
        <section className="w-full pt-16 flex flex-col items-center">
          
          <div className="text-center max-w-lg mb-16">
            <h2 className="text-3xl font-black text-text-main tracking-tight uppercase mb-3">
              System Architecture
            </h2>
            <p className="text-xs text-text-muted leading-relaxed">
              Decoupled layout architecture ensuring modern credentials validation and scalable JSON record storage.
            </p>
          </div>

          {/* Interactive CSS Architecture Node Map */}
          <div className="w-full bg-surface/30 border border-border rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden backdrop-blur-sm">
            
            {/* Node 1: Client */}
            <div className="flex flex-col items-center bg-canvas border border-border p-5 rounded-2xl w-44 text-center shadow-sm">
              <div className="w-7 h-7 rounded-full bg-surface-raised text-text-main border border-border flex items-center justify-center font-bold text-xs mb-2">
                UI
              </div>
              <span className="text-[11px] font-extrabold text-text-main uppercase">Vite Frontend</span>
              <span className="text-[9px] text-text-muted mt-1 leading-snug">React Single Page App, Framer Motion animations</span>
            </div>

            {/* Connector Line 1 */}
            <div className="hidden md:flex flex-1 h-0.5 border-t border-dashed border-border relative justify-center">
              <span className="absolute -top-3.5 text-[8px] font-mono text-text-muted bg-canvas px-1.5 flex items-center gap-1 uppercase tracking-wider">
                <Terminal size={8} /> JSON HTTP
              </span>
            </div>

            {/* Node 2: Core Server */}
            <div className="flex flex-col items-center bg-canvas border border-border p-5 rounded-2xl w-44 text-center shadow-md relative">
              <div className="w-7 h-7 rounded-full bg-surface-raised text-text-main border border-border flex items-center justify-center font-bold text-xs mb-2">
                API
              </div>
              <span className="text-[11px] font-extrabold text-text-main uppercase">Express Server</span>
              <span className="text-[9px] text-text-muted mt-1 leading-snug">Auth hashing (SHA-256), REST endpoints routing</span>
            </div>

            {/* Connector Line 2 */}
            <div className="hidden md:flex flex-1 h-0.5 border-t border-dashed border-border relative justify-center">
              <span className="absolute -top-3.5 text-[8px] font-mono text-text-muted bg-canvas px-1.5 flex items-center gap-1 uppercase tracking-wider">
                API CALL
              </span>
            </div>

            {/* Rightmost double subnodes (Database and AI) */}
            <div className="flex flex-col gap-4 w-full md:w-auto">
              {/* AI Node */}
              <div className="flex items-center gap-3 bg-canvas border border-border p-4 rounded-2xl w-full md:w-56 shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-surface-raised text-text-main border border-border flex items-center justify-center font-bold text-xs shrink-0">
                  AI
                </div>
                <div className="text-left min-w-0">
                  <div className="text-[11px] font-extrabold text-text-main uppercase truncate">Gemini API</div>
                  <span className="text-[9px] text-text-muted block mt-0.5">Google Gemini LLM model generation</span>
                </div>
              </div>
              {/* DB Node */}
              <div className="flex items-center gap-3 bg-canvas border border-border p-4 rounded-2xl w-full md:w-56 shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-surface-raised text-text-main border border-border flex items-center justify-center font-bold text-xs shrink-0">
                  DB
                </div>
                <div className="text-left min-w-0">
                  <div className="text-[11px] font-extrabold text-text-main uppercase truncate">JSON Database</div>
                  <span className="text-[9px] text-text-muted block mt-0.5">Persistent flat-file storage</span>
                </div>
              </div>
            </div>
            
          </div>
        </section>

        {/* SECTION 5: AUTHENTICATION (JUMP IN / LOGIN AT THE END) */}
        <section id="auth-section" className="w-full border-t border-border pt-16 flex flex-col items-center">
          
          <div className="w-full max-w-md">
            <div className="bg-canvas/95 dark:bg-zinc-900/60 border border-border rounded-[2rem] p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              
              {/* Inner card subtle top glow */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

              {/* Header Title */}
              <div className="text-center mb-8">
                <h2 className="text-xl font-black text-text-main tracking-tight uppercase">
                  {activeTab === 'login' ? 'Console Sign In' : 'Initiate Session'}
                </h2>
                <p className="text-xs text-text-muted mt-1.5">
                  {activeTab === 'login' 
                    ? 'Access your saved workspace layouts.' 
                    : 'Register your role to begin assessments.'
                  }
                </p>
              </div>

              {/* Tab Selector */}
              <div className="grid grid-cols-2 p-1 bg-surface-raised/60 dark:bg-zinc-950/60 rounded-xl border border-border mb-6">
                <button
                  type="button"
                  onClick={() => { setActiveTab('login'); setError(''); }}
                  className={`py-2 text-xs font-bold rounded-lg transition-all duration-200 ${
                    activeTab === 'login'
                      ? 'bg-canvas text-text-main shadow-soft'
                      : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('signup'); setError(''); }}
                  className={`py-2 text-xs font-bold rounded-lg transition-all duration-200 ${
                    activeTab === 'signup'
                      ? 'bg-canvas text-text-main shadow-soft'
                      : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form Render */}
              <AnimatePresence mode="wait">
                {activeTab === 'login' ? (
                  <motion.form
                    key="login-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    onSubmit={handleLoginSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1 text-left">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                          type="email"
                          required
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full pl-11 pr-4 py-3 bg-canvas border border-border rounded-xl text-xs text-text-main focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5 ml-1">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">
                          Password
                        </label>
                        <a href="#" className="text-[10px] text-text-muted hover:text-text-main hover:underline font-bold">Forgot?</a>
                      </div>
                      <div className="relative">
                        <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                          type="password"
                          required
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-11 pr-4 py-3 bg-canvas border border-border rounded-xl text-xs text-text-main focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-[11px] font-medium leading-normal text-left">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full mt-4 py-3.5 rounded-xl bg-accent text-canvas hover:opacity-90 font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-soft flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
                          <span>Authenticating...</span>
                        </>
                      ) : (
                        'Sign In'
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="signup-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    onSubmit={handleSignupSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1 text-left">
                        Full Name
                      </label>
                      <div className="relative">
                        <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                          type="text"
                          name="name"
                          required
                          value={signupData.name}
                          onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full pl-11 pr-4 py-3 bg-canvas border border-border rounded-xl text-xs text-text-main focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1 text-left">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                          type="email"
                          required
                          value={signupData.email}
                          onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full pl-11 pr-4 py-3 bg-canvas border border-border rounded-xl text-xs text-text-main focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1 text-left">
                        I am a...
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setSignupData({ ...signupData, role: 'student' })}
                          className={`py-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                            signupData.role === 'student'
                              ? 'bg-accent text-canvas border-accent shadow-sm'
                              : 'bg-canvas text-text-muted border-border hover:border-accent/40'
                          }`}
                        >
                          <UserCircle size={14} />
                          Student
                        </button>
                        <button
                          type="button"
                          onClick={() => setSignupData({ ...signupData, role: 'teacher' })}
                          className={`py-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                            signupData.role === 'teacher'
                              ? 'bg-accent text-canvas border-accent shadow-sm'
                              : 'bg-canvas text-text-muted border-border hover:border-accent/40'
                          }`}
                        >
                          <UserCircle size={14} />
                          Teacher
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1 text-left">
                        Password
                      </label>
                      <div className="relative">
                        <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                          type="password"
                          required
                          value={signupData.password}
                          onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                          placeholder="••••••••"
                          className="w-full pl-11 pr-4 py-3 bg-canvas border border-border rounded-xl text-xs text-text-main focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-medium leading-normal text-left">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full mt-4 py-3.5 rounded-xl bg-accent text-canvas hover:opacity-90 font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-soft flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
                          <span>Creating account...</span>
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>

            {/* Quick instructions / Demo Credentials */}
            <div className="mt-6 text-center">
              <p className="text-[11px] text-text-muted/65 leading-relaxed">
                Demo Accounts:<br />
                Teacher: <span className="font-semibold text-text-muted">teacher@example.com</span> / Password: <span className="font-semibold text-text-muted">teacher123</span><br />
                Student: <span className="font-semibold text-text-muted">tanishq@gmail.com</span> / Password: <span className="font-semibold text-text-muted">student123</span>
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-20 text-[10px] text-text-muted font-mono select-none">
        Klas Pro v1.0.21 &copy; {new Date().getFullYear()}
      </footer>

    </div>
  );
};

export default Login;
