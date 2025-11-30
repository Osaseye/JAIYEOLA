import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { backgroundMedia } from '../data/media';

const Countdown = ({ targetDate, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = null; // Time is up!
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      const newTime = calculateTimeLeft();
      setTimeLeft(newTime);
      if (!newTime) {
        onComplete();
      }
    }, 1000);

    return () => clearTimeout(timer);
  });

  // Background slideshow effect
  useEffect(() => {
    const interval = setInterval(() => {
      // Change media every 5 seconds
      setCurrentMediaIndex((prev) => (prev + 1) % backgroundMedia.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentMedia = backgroundMedia[currentMediaIndex];

  if (!timeLeft) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Dynamic Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMediaIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full object-cover"
        >
          {currentMedia.type === 'video' ? (
            <video
              src={currentMedia.src}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={currentMedia.src}
              alt="Memory"
              className="w-full h-full object-cover"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Pink Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-900/40 to-warm-dark/80 mix-blend-multiply" />

      {/* Content */}
      <div className="relative z-10 text-center p-6">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl md:text-5xl font-serif text-pink-100 mb-8 drop-shadow-lg"
        >
          Counting down to <br /> <span className="text-accent-rose italic">Valerie's Day</span>
        </motion.h1>

        <div className="grid grid-cols-4 gap-4 text-neutral-light">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="flex flex-col items-center bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
              <span className="text-3xl md:text-5xl font-bold font-mono">{value}</span>
              <span className="text-xs uppercase tracking-widest mt-1 opacity-80">{unit}</span>
            </div>
          ))}
        </div>
        
        <p className="mt-8 text-pink-200/80 text-sm animate-pulse">
          Wait for it... something special is loading.
        </p>
      </div>
    </div>
  );
};

export default Countdown;
