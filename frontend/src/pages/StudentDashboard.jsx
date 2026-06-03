import React from 'react';
import QuizDashboard from '../components/QuizDashboard';
import LeaderboardDrawer from '../components/LeaderboardDrawer';

const StudentDashboard = () => {
  return (
    <>
      <div className="flex-1 flex flex-col overflow-hidden px-12">
        <QuizDashboard />
      </div>
      <LeaderboardDrawer />
    </>
  );
};

export default StudentDashboard;
