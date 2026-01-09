"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useDesktopStore from '../../store/useDesktopStore';
import useSystemSounds from '../../hooks/useSystemSounds';

const BootSequence = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const { showBoot, hasBooted, assetsLoaded, setHasBooted, setAssetsLoaded } = useDesktopStore();
  const { playBootSound } = useSystemSounds();
  
  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  useEffect(() => {
    // If already booted and assets loaded, skip the boot sequence
    if (hasBooted && assetsLoaded && !showBoot) {
      onComplete();
      return;
    }
    
    // Play boot sound
    playBootSound();
    
    // Show skip button after 2 seconds
    const skipTimer = setTimeout(() => {
      setShowSkip(true);
    }, 2000);
    
    // Simulate loading progress (faster if reduced motion)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setHasBooted(true);
            setAssetsLoaded(true);
            onComplete();
          }, prefersReducedMotion ? 100 : 500);
          return 100;
        }
        return prev + (prefersReducedMotion ? 10 : 2);
      });
    }, prefersReducedMotion ? 10 : 50);
    
    return () => {
      clearTimeout(skipTimer);
      clearInterval(interval);
    };
  }, []);
  
  const handleSkip = () => {
    setHasBooted(true);
    setAssetsLoaded(true);
    onComplete();
  };
  
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, #0a0a0a 0%, #000000 100%)',
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo/Brand */}
      <motion.div
        className="mb-12"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="text-6xl md:text-8xl font-bold"
          style={{
            fontFamily: "'Pixelify Sans', monospace",
            background: 'linear-gradient(135deg, #3a7bc8 0%, #1e5799 50%, #124d77 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 20px rgba(58, 123, 200, 0.5))',
          }}
          animate={{
            filter: [
              'drop-shadow(0 0 20px rgba(58, 123, 200, 0.5))',
              'drop-shadow(0 0 30px rgba(58, 123, 200, 0.8))',
              'drop-shadow(0 0 20px rgba(58, 123, 200, 0.5))',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Windows 7
        </motion.div>
      </motion.div>
      
      {/* Progress dots */}
      <div className="flex space-x-3 mb-8">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full"
            style={{
              background: progress > i * 20 ? '#3a7bc8' : 'rgba(255, 255, 255, 0.2)',
              boxShadow: progress > i * 20 ? '0 0 10px #3a7bc8' : 'none',
            }}
            animate={
              progress > i * 20
                ? {
                    scale: [1, 1.2, 1],
                  }
                : {}
            }
            transition={{
              duration: 0.5,
              repeat: progress > i * 20 && progress < (i + 1) * 20 ? Infinity : 0,
            }}
          />
        ))}
      </div>
      
      {/* Loading text */}
      <motion.p
        className="text-gray-400 text-sm mb-4"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        Starting Windows...
      </motion.p>
      
      {/* Progress bar */}
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #3a7bc8 0%, #5ba3e8 100%)',
            boxShadow: '0 0 10px #3a7bc8',
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      {/* Skip button */}
      <AnimatePresence>
        {showSkip && (
          <motion.button
            onClick={handleSkip}
            className="mt-8 px-6 py-2 rounded text-sm font-medium transition-all"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            whileHover={{
              background: 'rgba(255, 255, 255, 0.2)',
              scale: 1.05,
            }}
            whileTap={{ scale: 0.95 }}
          >
            Skip (assets cached)
          </motion.button>
        )}
      </AnimatePresence>
      
      {/* Copyright */}
      <motion.p
        className="absolute bottom-8 text-gray-600 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        © Portfolio Edition • Not affiliated with Microsoft
      </motion.p>
    </motion.div>
  );
};

export default BootSequence;
