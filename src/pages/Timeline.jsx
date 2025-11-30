import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { allMedia } from '../data/media';
import { X, Heart, Sparkles } from 'lucide-react';

const messages = [
  "With love, from Segun ❤️",
  "Captured by Segun 📸",
  "A special memory from Segun ✨",
  "From Segun to you 🌹",
  "Thinking of you, Segun 💭",
  "Forever cherished, Segun 💖"
];

const getRandomMessage = () => messages[Math.floor(Math.random() * messages.length)];

const Timeline = () => {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [currentMessage, setCurrentMessage] = useState("");

  const handleMediaClick = (media) => {
    setSelectedMedia(media);
    setCurrentMessage(getRandomMessage());
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF0F5] to-[#FFE4E1] p-4 pb-32 overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <div className="flex justify-center items-center gap-2 mt-8 mb-2">
            <Sparkles className="text-accent-rose w-6 h-6" />
            <h1 className="text-4xl md:text-5xl font-serif text-warm-dark text-center">Our Memories</h1>
            <Sparkles className="text-accent-rose w-6 h-6" />
        </div>
        <p className="text-center text-accent-rose mb-12 italic font-light tracking-wide">Celebrating a decade of friendship</p>
      </motion.div>

      <div className="max-w-7xl mx-auto columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6 px-2">
        {allMedia.map((media, index) => (
          <GalleryItem key={index} media={media} index={index} onClick={() => handleMediaClick(media)} />
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center py-16"
      >
        <div className="inline-flex items-center gap-2 text-warm-dark font-serif text-xl bg-white/30 px-6 py-2 rounded-full backdrop-blur-sm">
            <span>Here's to many more moments</span>
            <Heart className="w-5 h-5 text-red-400 fill-red-400" />
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <MediaModal 
            media={selectedMedia} 
            message={currentMessage} 
            onClose={() => setSelectedMedia(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const GalleryItem = ({ media, index, onClick }) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2 }}
      className="break-inside-avoid mb-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white cursor-pointer group relative"
      onClick={onClick}
      layoutId={`media-${index}`}
    >
      {/* Loading Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-100 animate-pulse h-48" />
      )}

      {media.type === 'video' ? (
        <div className="relative">
            <video 
            src={media.src} 
            className="w-full h-auto object-cover pointer-events-none"
            muted
            playsInline
            onLoadedData={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Video
            </div>
        </div>
      ) : (
        <div className="relative">
            <img 
            src={media.src} 
            alt={`Memory ${index + 1}`} 
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            />
        </div>
      )}
    </motion.div>
  );
};

const MediaModal = ({ media, message, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative max-w-5xl w-full max-h-[95vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/80 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <X size={32} />
        </button>

        <div className="rounded-xl overflow-hidden shadow-2xl bg-black w-full flex justify-center border border-white/10">
           {media.type === 'video' ? (
            <video 
              src={media.src} 
              controls 
              autoPlay
              className="max-h-[80vh] w-auto object-contain"
            />
          ) : (
            <img 
              src={media.src} 
              alt="Memory" 
              className="max-h-[80vh] w-auto object-contain"
            />
          )}
        </div>

        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full border border-white/20 shadow-lg"
        >
          <p className="text-pink-100 font-serif text-xl italic tracking-wide">
            {message}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Timeline;
