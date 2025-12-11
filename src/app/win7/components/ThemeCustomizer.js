"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import useDesktopStore from '../../store/useDesktopStore';
import useSystemSounds from '../../hooks/useSystemSounds';

const themes = [
  {
    id: 'aero-blue',
    name: 'Aero Blue',
    description: 'Classic Windows 7 Aero theme',
    preview: 'linear-gradient(135deg, #3a7bc8 0%, #1e5799 50%, #124d77 100%)',
  },
  {
    id: 'graphite',
    name: 'Graphite',
    description: 'Sleek and professional dark theme',
    preview: 'linear-gradient(135deg, #5f6469 0%, #3f4447 50%, #2a2d2f 100%)',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Deep purple night theme',
    preview: 'linear-gradient(135deg, #2d2d44 0%, #1a1a2e 50%, #0f0f1a 100%)',
  },
];

const ThemeCustomizer = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useDesktopStore();
  const { playClick, playWindowClose } = useSystemSounds();
  
  const handleThemeSelect = (themeId) => {
    playClick();
    setTheme(themeId);
  };
  
  const handleClose = () => {
    playWindowClose();
    onClose();
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          
          {/* Theme Customizer Window */}
          <motion.div
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 rounded-lg overflow-hidden"
            style={{
              background: 'var(--win7-glass-bg, rgba(30, 87, 153, 0.95))',
              backdropFilter: 'blur(30px)',
              border: '1px solid var(--win7-glass-border, rgba(255, 255, 255, 0.4))',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
            }}
            initial={{ opacity: 0, scale: 0.9, y: '-45%' }}
            animate={{ opacity: 1, scale: 1, y: '-50%' }}
            exit={{ opacity: 0, scale: 0.9, y: '-45%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Title Bar */}
            <div
              className="flex items-center justify-between px-4 py-3 border-b border-white/20"
              style={{ background: 'rgba(0, 0, 0, 0.2)' }}
            >
              <div className="flex items-center space-x-2 text-white">
                <span>🎨</span>
                <span className="font-semibold">Theme Customizer</span>
              </div>
              <motion.button
                onClick={handleClose}
                className="p-1 rounded hover:bg-red-500/50 transition-colors text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTimes />
              </motion.button>
            </div>
            
            {/* Content */}
            <div className="p-6">
              <h2 className="text-white text-xl font-semibold mb-2">Choose Your Theme</h2>
              <p className="text-white/70 text-sm mb-6">
                Select a theme to customize the appearance of your Windows 7 desktop
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {themes.map((themeOption) => (
                  <motion.button
                    key={themeOption.id}
                    onClick={() => handleThemeSelect(themeOption.id)}
                    className="relative p-4 rounded-lg border-2 transition-all text-left"
                    style={{
                      background: 'rgba(0, 0, 0, 0.2)',
                      borderColor: theme === themeOption.id 
                        ? 'rgba(255, 255, 255, 0.6)' 
                        : 'rgba(255, 255, 255, 0.2)',
                      boxShadow: theme === themeOption.id 
                        ? '0 0 20px rgba(255, 255, 255, 0.3)' 
                        : 'none',
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      borderColor: 'rgba(255, 255, 255, 0.5)',
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Theme preview */}
                    <div
                      className="w-full h-24 rounded mb-3"
                      style={{
                        background: themeOption.preview,
                        boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)',
                      }}
                    />
                    
                    {/* Theme name */}
                    <h3 className="text-white font-semibold mb-1">
                      {themeOption.name}
                    </h3>
                    
                    {/* Theme description */}
                    <p className="text-white/70 text-xs">
                      {themeOption.description}
                    </p>
                    
                    {/* Selected indicator */}
                    {theme === themeOption.id && (
                      <motion.div
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                      >
                        <span className="text-white text-xs">✓</span>
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
              
              {/* Additional info */}
              <motion.div
                className="mt-6 p-4 rounded-lg"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-white/80 text-sm">
                  <strong>💡 Tip:</strong> Your theme preference is automatically saved and will persist across sessions.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ThemeCustomizer;
