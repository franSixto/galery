"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaClock, FaCalendar, FaQuoteLeft, FaTimes } from 'react-icons/fa';
import { IoMdPlay, IoMdPause, IoMdSkipForward, IoMdSkipBackward } from 'react-icons/io';
import useDesktopStore from '../../store/useDesktopStore';

const quotes = [
  { text: "Code is poetry written in logic.", author: "Anonymous" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
];

const ClockGadget = () => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="glass-panel p-4 rounded-lg">
      <div className="flex items-center mb-3 text-white">
        <FaClock className="mr-2" />
        <span className="font-semibold text-sm">Clock</span>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold text-white mb-1" style={{ fontFamily: 'monospace' }}>
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div className="text-xs text-white/70">
          {time.toLocaleTimeString('en-US', { second: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

const CalendarGadget = () => {
  const [date, setDate] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  
  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
  const monthDay = date.getDate();
  const monthName = date.toLocaleDateString('en-US', { month: 'long' });
  const year = date.getFullYear();
  
  return (
    <div className="glass-panel p-4 rounded-lg">
      <div className="flex items-center mb-3 text-white">
        <FaCalendar className="mr-2" />
        <span className="font-semibold text-sm">Calendar</span>
      </div>
      <div className="text-center">
        <div className="text-5xl font-bold text-white mb-1">{monthDay}</div>
        <div className="text-sm text-white/90 font-medium">{monthName} {year}</div>
        <div className="text-xs text-white/70 mt-1">{dayName}</div>
      </div>
    </div>
  );
};

const MiniMediaPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState("Portfolio Theme");
  
  return (
    <div className="glass-panel p-4 rounded-lg">
      <div className="flex items-center mb-3 text-white">
        <span className="text-lg mr-2">🎵</span>
        <span className="font-semibold text-sm">Media Player</span>
      </div>
      <div className="mb-3">
        <div className="text-white text-sm font-medium truncate mb-1">{currentTrack}</div>
        <div className="text-white/60 text-xs">Demo Track</div>
      </div>
      <div className="flex items-center justify-center space-x-2">
        <motion.button
          className="p-2 rounded text-white hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <IoMdSkipBackward />
        </motion.button>
        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-3 rounded-full text-white bg-white/10 hover:bg-white/20 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isPlaying ? <IoMdPause size={20} /> : <IoMdPlay size={20} />}
        </motion.button>
        <motion.button
          className="p-2 rounded text-white hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <IoMdSkipForward />
        </motion.button>
      </div>
    </div>
  );
};

const QuoteGadget = () => {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [quoteIndex, setQuoteIndex] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => {
        const next = (prev + 1) % quotes.length;
        setCurrentQuote(quotes[next]);
        return next;
      });
    }, 30000); // Change quote every 30 seconds
    
    return () => clearInterval(timer);
  }, []);
  
  const nextQuote = () => {
    const next = (quoteIndex + 1) % quotes.length;
    setQuoteIndex(next);
    setCurrentQuote(quotes[next]);
  };
  
  return (
    <div className="glass-panel p-4 rounded-lg">
      <div className="flex items-center justify-between mb-3 text-white">
        <div className="flex items-center">
          <FaQuoteLeft className="mr-2 text-sm" />
          <span className="font-semibold text-sm">Quote of the Day</span>
        </div>
        <motion.button
          onClick={nextQuote}
          className="text-xs px-2 py-1 rounded hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Next
        </motion.button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={quoteIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-white text-sm italic mb-2 leading-relaxed">
            "{currentQuote.text}"
          </p>
          <p className="text-white/70 text-xs text-right">— {currentQuote.author}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const GadgetsSidebar = () => {
  const { showGadgets, toggleGadgets } = useDesktopStore();
  
  return (
    <AnimatePresence>
      {showGadgets && (
        <motion.div
          className="fixed right-0 top-0 bottom-12 w-64 z-30 p-4 overflow-y-auto"
          style={{
            background: 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(10px)',
          }}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg">Gadgets</h2>
            <motion.button
              onClick={toggleGadgets}
              className="p-1 rounded text-white hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes />
            </motion.button>
          </div>
          
          <div className="space-y-4">
            <ClockGadget />
            <CalendarGadget />
            <MiniMediaPlayer />
            <QuoteGadget />
          </div>
          
          {/* Easter egg - hidden message at bottom */}
          <motion.div
            className="mt-8 p-3 rounded-lg text-center"
            style={{
              background: 'rgba(255, 215, 0, 0.1)',
              border: '1px solid rgba(255, 215, 0, 0.3)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            whileHover={{
              background: 'rgba(255, 215, 0, 0.2)',
              scale: 1.02,
            }}
          >
            <div className="text-2xl mb-1">🎉</div>
            <div className="text-yellow-400 text-xs font-medium">
              Easter Egg Found!
            </div>
            <div className="text-white/70 text-xs mt-1">
              You discovered the gadgets panel
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GadgetsSidebar;
