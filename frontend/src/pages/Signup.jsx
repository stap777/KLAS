import React from 'react';
import Login from './Login';

const Signup = ({ isDark }) => {
  return <Login isDark={isDark} defaultTab="signup" />;
};

export default Signup;
