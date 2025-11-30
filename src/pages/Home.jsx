import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-pink-300 flex flex-col items-center justify-center p-4 text-center">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-serif text-warm-dark mb-8"
      >
        Happy Birthday, [Her Name]
      </motion.h1>
      
      <div className="grid gap-6 w-full max-w-md">
        <Link to="/timeline" className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
          <h2 className="text-2xl font-semibold text-accent-rose">10 Years of Us ✨</h2>
          <p className="text-gray-600 mt-2">A journey through our memories</p>
        </Link>
        
        <Link to="/generator" className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
          <h2 className="text-2xl font-semibold text-accent-rose">Message Generator 💬</h2>
          <p className="text-gray-600 mt-2">Pick a vibe, get a message</p>
        </Link>
        
        <Link to="/letter" className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
          <h2 className="text-2xl font-semibold text-accent-rose">The Letter Room 📜</h2>
          <p className="text-gray-600 mt-2">Something special for you</p>
        </Link>
      </div>
    </div>
  );
};

export default Home;
