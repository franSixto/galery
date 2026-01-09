"use client";

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import useDesktopStore from '../store/useDesktopStore';
import BootSequence from './components/BootSequence';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import GadgetsSidebar from './components/GadgetsSidebar';
import ThemeCustomizer from './components/ThemeCustomizer';

export default function Win7Desktop() {
  const [isBooting, setIsBooting] = useState(true);
  const [showThemeCustomizer, setShowThemeCustomizer] = useState(false);
  const { setTheme, theme } = useDesktopStore();
  
  useEffect(() => {
    // Initialize theme on mount
    if (theme) {
      setTheme(theme);
    }
  }, []);
  
  const handleBootComplete = () => {
    setIsBooting(false);
  };
  
  return (
    <div className="w-full h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {isBooting ? (
          <BootSequence key="boot" onComplete={handleBootComplete} />
        ) : (
          <React.Fragment key="desktop">
            <Desktop />
            <GadgetsSidebar />
            <Taskbar onOpenThemeCustomizer={() => setShowThemeCustomizer(true)} />
            <ThemeCustomizer 
              isOpen={showThemeCustomizer} 
              onClose={() => setShowThemeCustomizer(false)} 
            />
          </React.Fragment>
        )}
      </AnimatePresence>
    </div>
  );
}
