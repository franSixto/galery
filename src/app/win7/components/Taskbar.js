"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWindows, FaVolumeUp, FaVolumeMute, FaClock } from 'react-icons/fa';
import { IoMdSettings } from 'react-icons/io';
import useDesktopStore from '../../store/useDesktopStore';
import useSystemSounds from '../../hooks/useSystemSounds';

const Taskbar = ({ onOpenThemeCustomizer }) => {
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const startMenuRef = useRef(null);
  
  const { 
    windows, 
    soundsEnabled, 
    showGadgets,
    toggleSounds, 
    toggleGadgets,
    restoreWindow,
    theme 
  } = useDesktopStore();
  
  const { playClick, playContextMenu } = useSystemSounds();
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (startMenuRef.current && !startMenuRef.current.contains(event.target)) {
        setShowStartMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleStartClick = () => {
    playClick();
    setShowStartMenu(!showStartMenu);
  };
  
  const handleSoundToggle = () => {
    playClick();
    toggleSounds();
  };
  
  const handleGadgetsToggle = () => {
    playClick();
    toggleGadgets();
  };
  
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };
  
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'numeric',
      day: 'numeric',
      year: 'numeric'
    });
  };
  
  return (
    <>
      <motion.div
        className="fixed bottom-0 left-0 right-0 h-12 flex items-center px-2 z-40"
        style={{
          background: 'var(--win7-glass-bg, rgba(30, 87, 153, 0.7))',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--win7-glass-border, rgba(255, 255, 255, 0.4))',
          boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.3)',
        }}
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Start button */}
        <motion.button
          onClick={handleStartClick}
          className="h-9 px-3 mr-2 rounded flex items-center space-x-2 font-semibold text-white"
          style={{
            background: showStartMenu 
              ? 'rgba(0, 0, 0, 0.3)' 
              : 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: showStartMenu 
              ? 'inset 0 2px 4px rgba(0, 0, 0, 0.3)' 
              : '0 1px 2px rgba(0, 0, 0, 0.2)',
          }}
          whileHover={{ 
            background: 'linear-gradient(180deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)' 
          }}
          whileTap={{ scale: 0.95 }}
        >
          <FaWindows className="text-lg" />
          <span className="text-sm hidden sm:inline">Start</span>
        </motion.button>
        
        {/* Window buttons */}
        <div className="flex-1 flex items-center space-x-1 overflow-x-auto">
          {windows.filter(w => !w.minimized).map((window) => (
            <motion.button
              key={window.id}
              onClick={() => {
                playClick();
                restoreWindow(window.id);
              }}
              className="h-9 px-3 rounded flex items-center space-x-2 text-white text-sm max-w-xs truncate"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
              }}
              whileHover={{ 
                background: 'linear-gradient(180deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)' 
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
            >
              {window.icon && <span>{window.icon}</span>}
              <span className="truncate">{window.title}</span>
            </motion.button>
          ))}
        </div>
        
        {/* System tray */}
        <div className="flex items-center space-x-2 ml-2 pl-2 border-l border-white/20">
          {/* Sound toggle */}
          <motion.button
            onClick={handleSoundToggle}
            className="p-2 rounded text-white hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={soundsEnabled ? "Mute sounds" : "Unmute sounds"}
          >
            {soundsEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
          </motion.button>
          
          {/* Theme customizer */}
          <motion.button
            onClick={() => {
              playClick();
              onOpenThemeCustomizer();
            }}
            className="p-2 rounded text-white hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Theme customizer"
          >
            <IoMdSettings />
          </motion.button>
          
          {/* Clock */}
          <motion.div 
            className="text-white text-xs px-2 py-1 rounded hover:bg-white/10 cursor-pointer transition-colors"
            whileHover={{ scale: 1.05 }}
            title={formatDate(currentTime)}
          >
            <div className="font-semibold">{formatTime(currentTime)}</div>
            <div className="text-[10px] opacity-80">{formatDate(currentTime)}</div>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Start Menu */}
      <AnimatePresence>
        {showStartMenu && (
          <motion.div
            ref={startMenuRef}
            className="fixed bottom-12 left-2 w-80 rounded-t-lg overflow-hidden z-50"
            style={{
              background: 'var(--win7-glass-bg, rgba(30, 87, 153, 0.9))',
              backdropFilter: 'blur(30px)',
              border: '1px solid var(--win7-glass-border, rgba(255, 255, 255, 0.4))',
              boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.4)',
            }}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-4">
              <div className="space-y-2">
                <motion.button
                  onClick={handleGadgetsToggle}
                  className="w-full p-3 rounded text-left text-white hover:bg-white/10 transition-colors"
                  whileHover={{ x: 4 }}
                >
                  {showGadgets ? '📊 Hide Gadgets' : '📊 Show Gadgets'}
                </motion.button>
                
                <motion.button
                  onClick={() => {
                    playClick();
                    onOpenThemeCustomizer();
                    setShowStartMenu(false);
                  }}
                  className="w-full p-3 rounded text-left text-white hover:bg-white/10 transition-colors"
                  whileHover={{ x: 4 }}
                >
                  🎨 Theme Customizer
                </motion.button>
                
                <motion.a
                  href="/"
                  className="block w-full p-3 rounded text-left text-white hover:bg-white/10 transition-colors"
                  whileHover={{ x: 4 }}
                  onClick={playClick}
                >
                  🏠 Back to Main Gallery
                </motion.a>
              </div>
            </div>
            
            <div 
              className="p-3 text-center text-white text-xs border-t border-white/20"
              style={{ background: 'rgba(0, 0, 0, 0.2)' }}
            >
              Windows 7 Portfolio Edition
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Taskbar;
