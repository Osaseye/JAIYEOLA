import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import Generator from './pages/Generator';
import LetterRoom from './pages/LetterRoom';
import Countdown from './components/Countdown';
import BottomNav from './components/BottomNav';

function App() {
  // Set the target date for Valerie's birthday
  // For testing, set this to a past date to see the app immediately
  // For production, set this to her actual birthday: e.g., '2025-12-05T00:00:00'
  const TARGET_DATE = '2025-12-02T00:00:00'; 
  
  // State to track if the countdown is finished
  // We initialize based on whether the date has already passed
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return new Date() >= new Date(TARGET_DATE);
  });

  const handleCountdownComplete = () => {
    setIsUnlocked(true);
  };

  return (
    <Router>
      <div className="font-sans text-warm-dark antialiased min-h-screen bg-neutral-light pb-24">
        {!isUnlocked ? (
          <Countdown targetDate={TARGET_DATE} onComplete={handleCountdownComplete} />
        ) : (
          <>
            <Routes>
              <Route path="/" element={<Navigate to="/timeline" replace />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/generator" element={<Generator />} />
              <Route path="/letter" element={<LetterRoom />} />
            </Routes>
            <BottomNav />
          </>
        )}
      </div>
    </Router>
  );
}

export default App;
