import React from 'react';
import { NavLink } from 'react-router-dom';
import { Heart, MessageCircleHeart, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-40 pointer-events-none">
      <div className="bg-white/90 backdrop-blur-lg border border-pink-200 shadow-2xl rounded-full px-6 py-3 flex items-center gap-8 pointer-events-auto">
        <NavItem to="/timeline" icon={<Heart size={24} />} label="Memories" />
        <NavItem to="/generator" icon={<MessageCircleHeart size={24} />} label="Wishes" />
        <NavItem to="/letter" icon={<Mail size={24} />} label="Letter" />
      </div>
    </div>
  );
};

const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative flex flex-col items-center gap-1 transition-all duration-300 px-2 ${
        isActive ? 'text-accent-rose scale-110' : 'text-gray-400 hover:text-gray-600'
      }`
    }
  >
    {({ isActive }) => (
      <>
        <div className="relative p-2">
          {/* Active Background Glow */}
          {isActive && (
            <motion.div
              layoutId="nav-glow"
              className="absolute inset-0 bg-pink-100 rounded-full -z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          {icon}
        </div>
        <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
      </>
    )}
  </NavLink>
);

export default BottomNav;
