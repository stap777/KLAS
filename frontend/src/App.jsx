import React, { useState, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import DashboardLayout from './layouts/DashboardLayout';

import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import Analytics from './pages/Analytics';
import Students from './pages/Students';
import Login from './pages/Login';
import Signup from './pages/Signup';
import QuizAttempt from './components/QuizAttempt';

import KlasLogo from './components/KlasLogo';
import { useAuth } from './context/AuthContext';

const PrivateRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  
  if (!user) {
    return <Login isDark={true} />;
  }
  
  if (requiredRole && user.role !== requiredRole) {
    return <div className="p-10 text-center">Unauthorized Access</div>;
  }
  
  return children;
};

function App() {
  const isDark = true;

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="w-full min-h-screen bg-canvas text-text-main transition-colors duration-300">
      <BrowserRouter>
        <Routes>
          {/* LOGIN PAGE */}
          <Route
            path="/"
            element={
              <Login
                isDark={isDark}
              />
            }
          />

          {/* SIGNUP PAGE */}
          <Route
            path="/signup"
            element={
              <Signup
                isDark={isDark}
              />
            }
          />

          {/* DASHBOARD LAYOUT */}
          <Route
            element={
              <DashboardLayout
                isDark={isDark}
              />
            }
          >
            {/* TEACHER */}
            <Route
              path="/teacher"
              element={
                <PrivateRoute requiredRole="teacher">
                  <TeacherDashboard />
                </PrivateRoute>
              }
            />

            {/* STUDENT */}
            <Route
              path="/student"
              element={
                <PrivateRoute requiredRole="student">
                  <StudentDashboard />
                </PrivateRoute>
              }
            />

            {/* ANALYTICS */}
            <Route
              path="/analytics"
              element={
                <PrivateRoute>
                  <Analytics />
                </PrivateRoute>
              }
            />

            {/* STUDENTS */}
            <Route
              path="/students"
              element={
                <PrivateRoute requiredRole="teacher">
                  <Students />
                </PrivateRoute>
              }
            />
          </Route>

          {/* QUIZ ATTEMPT */}
          <Route
            path="/quiz/:id"
            element={
              <PrivateRoute>
                <QuizAttempt />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;