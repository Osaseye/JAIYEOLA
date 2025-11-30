import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const LetterRoom = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFF0F5] flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-200/40"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: [null, Math.random() * -100],
              opacity: [0.4, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Heart size={Math.random() * 30 + 10} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-lg h-[600px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              className="relative cursor-pointer group"
              onClick={() => setIsOpen(true)}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.5 } }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Envelope Body */}
              <div className="w-80 h-52 bg-rose-100 rounded-lg shadow-2xl relative overflow-hidden border-2 border-rose-200">
                {/* Bottom Flap */}
                <div className="absolute bottom-0 left-0 w-full h-full bg-rose-200 clip-path-envelope-bottom z-10"></div>
                {/* Side Flaps */}
                <div className="absolute top-0 left-0 w-1/2 h-full bg-rose-300 clip-path-envelope-left z-10"></div>
                <div className="absolute top-0 right-0 w-1/2 h-full bg-rose-300 clip-path-envelope-right z-10"></div>
                
                {/* Top Flap (The one that opens) */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-1/2 bg-rose-400 origin-top z-20 shadow-md flex items-center justify-center"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  animate={{ rotateX: 0 }}
                >
                  <div className="w-8 h-8 bg-red-600 rounded-full shadow-sm flex items-center justify-center mt-[-10px]">
                    <span className="text-white text-xs font-bold">V</span>
                  </div>
                </motion.div>

                {/* "Click to Open" Hint */}
                <div className="absolute -bottom-12 left-0 w-full text-center">
                  <p className="text-rose-400 font-medium text-sm animate-bounce">Tap to open</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ y: 100, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ 
                type: "spring", 
                damping: 20, 
                stiffness: 100, 
                delay: 0.2 
              }}
              className="bg-white w-full max-w-md p-8 rounded-sm shadow-2xl relative"
              style={{
                backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px)',
                backgroundSize: '100% 2rem',
                lineHeight: '2rem'
              }}
            >
              {/* Paper Texture/Fold */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-gray-50 shadow-sm" style={{ clipPath: 'polygon(0 0, 0% 100%, 100% 100%)' }}></div>
              
              <div className="font-handwriting text-gray-800 space-y-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                >
                  <p className="text-xl font-bold text-rose-500 mb-4">Happy Birthday Valerie!</p>
                  
                  <p>
                    It feels like only yesterday we were in SS3 at Valencia, just gisting in class. Now look at you—in 300L and turning 19!
                  </p>
                  
                  <p>
                    You're one of my oldest friends—10 years is a huge milestone. I just want you to know that I love you so much and I wish you the very best. Here's to many more years to come!
                  </p>

                  <p className="mt-8 text-right font-bold text-rose-500">
                    With love,<br/>
                    Segun
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CSS for Envelope Shapes */}
      <style>{`
        .clip-path-envelope-bottom {
          clip-path: polygon(0 100%, 50% 50%, 100% 100%);
        }
        .clip-path-envelope-left {
          clip-path: polygon(0 0, 0 100%, 100% 50%);
        }
        .clip-path-envelope-right {
          clip-path: polygon(100% 0, 100% 100%, 0 50%);
        }
        .font-handwriting {
          font-family: 'Dancing Script', cursive, sans-serif;
        }
      `}</style>
    </div>
  );
};

export default LetterRoom;
