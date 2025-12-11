"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTimes, FaMinus, FaSquare } from 'react-icons/fa';
import useDesktopStore from '../../store/useDesktopStore';
import useSystemSounds from '../../hooks/useSystemSounds';

const Window = ({ window }) => {
  const [position, setPosition] = useState({ 
    x: window.x || 100 + window.id * 30, 
    y: window.y || 80 + window.id * 30 
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const windowRef = useRef(null);
  
  const { 
    closeWindow, 
    minimizeWindow, 
    maximizeWindow, 
    bringToFront 
  } = useDesktopStore();
  
  const { playWindowClose, playWindowMinimize } = useSystemSounds();
  
  useEffect(() => {
    const checkMobile = () => window.innerWidth < 768;
    setIsMobile(checkMobile());
    
    const handleResize = () => setIsMobile(checkMobile());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const width = window.maximized || isMobile ? '100vw' : `${window.width || 600}px`;
  const height = window.maximized || isMobile ? 'calc(100vh - 3rem)' : `${window.height || 400}px`;
  const finalPosition = window.maximized || isMobile ? { x: 0, y: 0 } : position;
  
  useEffect(() => {
    if (window.minimized) {
      setIsDragging(false);
    }
  }, [window.minimized]);
  
  const handleMouseDown = (e) => {
    if (window.maximized) return;
    
    e.preventDefault();
    bringToFront(window.id);
    setIsDragging(true);
    
    const rect = windowRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };
  
  useEffect(() => {
    if (!isDragging) return;
    
    const handleMouseMove = (e) => {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    };
    
    const handleMouseUp = () => {
      setIsDragging(false);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);
  
  const handleClose = () => {
    playWindowClose();
    closeWindow(window.id);
  };
  
  const handleMinimize = () => {
    playWindowMinimize();
    minimizeWindow(window.id);
  };
  
  const handleMaximize = () => {
    maximizeWindow(window.id);
  };
  
  if (window.minimized) return null;
  
  return (
    <motion.div
      ref={windowRef}
      className="fixed z-20 rounded-lg overflow-hidden select-none"
      style={{
        left: finalPosition.x,
        top: finalPosition.y,
        width,
        height,
        background: 'var(--win7-glass-bg, rgba(30, 87, 153, 0.9))',
        backdropFilter: 'blur(30px)',
        border: '1px solid var(--win7-glass-border, rgba(255, 255, 255, 0.4))',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        cursor: isDragging ? 'grabbing' : 'default',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      onClick={() => bringToFront(window.id)}
    >
      {/* Title Bar */}
      <div
        className="flex items-center justify-between px-3 py-2 border-b border-white/20 cursor-move"
        style={{ background: 'rgba(0, 0, 0, 0.2)' }}
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center space-x-2 text-white">
          {window.icon && <span>{window.icon}</span>}
          <span className="font-semibold text-sm">{window.title}</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <motion.button
            onClick={handleMinimize}
            className="w-8 h-6 rounded flex items-center justify-center hover:bg-white/10 transition-colors text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Minimize"
          >
            <FaMinus size={12} />
          </motion.button>
          
          <motion.button
            onClick={handleMaximize}
            className="w-8 h-6 rounded flex items-center justify-center hover:bg-white/10 transition-colors text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Maximize"
          >
            <FaSquare size={10} />
          </motion.button>
          
          <motion.button
            onClick={handleClose}
            className="w-8 h-6 rounded flex items-center justify-center hover:bg-red-500/50 transition-colors text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Close"
          >
            <FaTimes size={14} />
          </motion.button>
        </div>
      </div>
      
      {/* Content */}
      <div 
        className="overflow-auto"
        style={{
          height: 'calc(100% - 40px)',
          background: 'rgba(0, 0, 0, 0.3)',
        }}
      >
        {window.content}
      </div>
    </motion.div>
  );
};

export default Window;
