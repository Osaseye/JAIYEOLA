import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Copy, RefreshCw, Quote, Loader2 } from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Import local images
import imgSentimental from '../assets/Jaiyeola/Images/Snapchat-1076549933.jpg';
import imgHype from '../assets/Jaiyeola/Images/Snapchat-1419697524.jpg';
import imgFunny from '../assets/Jaiyeola/Images/Snapchat-1896289887.jpg';

// TODO: Replace with the actual API key provided by the user
const GEMINI_API_KEY = "AIzaSyBycZtvZnEndnngDVL327XRFktsFalv5hw"; 

const vibes = [
  {
    id: 'sentimental',
    label: 'Sentimental',
    image: imgSentimental,
    color: 'from-rose-400/80 to-pink-600/80',
    prompt: "Write a short, sentimental, heartwarming birthday wish for my close friend Valerie in a Nigerian context. Use Nigerian English/Pidgin nuances. Focus on prayers, growth, and love. Max 2 sentences.",
    messages: [
      "Happy Birthday Valerie! God has already blessed you, I'm just here to say Amen. Shine forever my person! ❤️",
      "To my personal person, happy birthday! May your days be long and your blessings be plenty. No shaking! 🌸",
      "Valerie, you are too much! Thank you for being a real one. May God continue to elevate you. ✨",
      "Happy Birthday! As you add another year, may joy never finish from your life. You get level! 💖",
      "My sister from another mother, happy birthday! I celebrate grace in your life today. Enjoy your day! 🌍",
      "Happy Birthday Val! You are a gem. May lines continue to fall in pleasant places for you. 🎁",
      "Cheers to more life and more wins! We go dey alright las las. Happy Birthday! 🥂"
    ]
  },
  {
    id: 'hype',
    label: 'Hype',
    image: imgHype,
    color: 'from-amber-400/80 to-orange-600/80',
    prompt: "Write a short, high-energy, hype birthday wish for my friend Valerie (she's a baddie) using Nigerian slang/Pidgin. Use words like 'Odogwu', 'Pepper them', 'Soft life'. Max 2 sentences.",
    messages: [
      "Odogwu Valerie! Happy Birthday to the Queen of Soft Life! Pepper them until they tire! 🌶️🔥",
      "See person pikin! You too fine abeg. Happy Birthday Val, continue to choke us with beauty! 💎",
      "Happy Birthday! Who dey breathe if you no breathe? Step on our necks, we are your carpet! 💅",
      "Jaiye lo! It's your day, make sure you chop life before life chop you. Happy Birthday Baddie! 💃",
      "Give them! Happy Birthday to the realest. No loose guard, enjoy your day to the fullest! 🚨",
      "Happy Birthday! You are doing well. Keep shining and keep winning. We dey your back! 👑",
      "Omo! See beauty! Happy Birthday to the hottest spec. The world is not ready! 🌍✋"
    ]
  },
  {
    id: 'funny',
    label: 'Funny',
    image: imgFunny,
    color: 'from-blue-400/80 to-indigo-600/80',
    prompt: "Write a short, funny, witty birthday wish for my friend Valerie in a Nigerian context. Poke fun at age, 'Sapa', or Nigerian struggles. Do NOT mention me giving her money. Max 2 sentences.",
    messages: [
      "Happy Birthday Val! I wanted to buy you a G-Wagon but Sapa said I should maintain my lane. Manage this text! 🎁",
      "You are getting old oh! Soon you will start dancing offbeat at Owambe. Happy Birthday sha! 🍷",
      "Happy Birthday! May your happiness be plenty like Nigerian Jollof and your problems small like Ghana Jollof. 🇳🇬",
      "Valerie, happy birthday! I hope you find husband this year so we can eat rice. No pressure though! 💍",
      "Happy Birthday! Enjoy your day, but remember say rice cost for market. Cut your coat according to your size! 📉",
      "Happy Birthday! You don't look a day over 'Small Girl Big God'. Enjoy your day! 🧴",
      "At least you're not as old as you will be next year. Enjoy it while it lasts! 👴"
    ]
  }
];

const Generator = () => {
  const [selectedVibe, setSelectedVibe] = useState(null);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const generateMessage = async (vibe) => {
    setSelectedVibe(vibe.id);
    setIsCopied(false);
    
    if (GEMINI_API_KEY) {
      setIsLoading(true);
      try {
        const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite"});
        const result = await model.generateContent(vibe.prompt);
        const response = await result.response;
        const text = response.text();
        setGeneratedMessage(text);
      } catch (error) {
        console.error("Error generating content:", error);
        // Fallback to static
        const randomMsg = vibe.messages[Math.floor(Math.random() * vibe.messages.length)];
        setGeneratedMessage(randomMsg);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Static generation
      const randomMsg = vibe.messages[Math.floor(Math.random() * vibe.messages.length)];
      setGeneratedMessage(randomMsg);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedMessage);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FFF0F5] p-4 pb-32 overflow-x-hidden font-sans">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mb-8 flex justify-center items-center max-w-2xl mx-auto"
      >
        <div className="flex items-center gap-2">
            <Sparkles className="text-rose-500 w-6 h-6" />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Wishes AI</h1>
        </div>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        <p className="text-center text-gray-500 mb-8 font-medium">Choose a vibe to generate a wish </p>

        {/* Vibe Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {vibes.map((vibe) => (
            <motion.button
              key={vibe.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => generateMessage(vibe)}
              className={`relative h-40 md:h-48 rounded-3xl overflow-hidden shadow-md transition-all group ${
                selectedVibe === vibe.id ? 'ring-4 ring-pink-300 ring-offset-2' : ''
              }`}
            >
              {/* Background Image */}
              <img 
                src={vibe.image} 
                alt={vibe.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${vibe.color} opacity-60 group-hover:opacity-70 transition-opacity`} />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                <span className="text-2xl font-bold tracking-wide drop-shadow-md">{vibe.label}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Message Display */}
        <AnimatePresence mode="wait">
          {(generatedMessage || isLoading) && (
            <motion.div
              key={generatedMessage || 'loading'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-pink-100 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-300 via-pink-400 to-orange-300" />
              <Quote className="absolute top-6 left-6 text-pink-50 w-16 h-16 -z-0 rotate-12" />
              
              <div className="relative z-10 min-h-[120px] flex flex-col justify-center items-center">
                {isLoading ? (
                  <div className="flex flex-col items-center gap-3 text-pink-400">
                    <Loader2 className="animate-spin w-8 h-8" />
                    <span className="text-sm font-medium">Consulting the AI muse...</span>
                  </div>
                ) : (
                  <>
                    <p className="text-xl md:text-2xl font-medium text-gray-800 text-center leading-relaxed mb-8 font-serif">
                      "{generatedMessage}"
                    </p>

                    <div className="flex justify-center gap-3">
                      <button 
                        onClick={copyToClipboard}
                        className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all active:scale-95 shadow-lg hover:shadow-xl"
                      >
                        {isCopied ? 'Copied!' : (
                          <>
                            <Copy size={18} /> 
                            <span className="font-medium">Copy Text</span>
                          </>
                        )}
                      </button>
                      <button 
                        onClick={() => generateMessage(vibes.find(v => v.id === selectedVibe))}
                        className="p-3 text-gray-500 hover:text-pink-600 transition-colors rounded-full hover:bg-pink-50 border border-gray-100"
                        title="Generate Another"
                      >
                        <RefreshCw size={20} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Generator;
