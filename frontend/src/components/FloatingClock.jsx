import React, { useState, useEffect } from 'react';

const FloatingClock = () => {
  const [time, setTime] = useState('');
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleString('en-US', { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-24 text-xs font-medium text-text-muted z-50 pointer-events-none opacity-80">
      {time}
    </div>
  );
};

export default FloatingClock;
