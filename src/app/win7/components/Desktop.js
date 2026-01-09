"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFolder, FaImage, FaCode, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import useDesktopStore from '../../store/useDesktopStore';
import useSystemSounds from '../../hooks/useSystemSounds';
import Window from './Window';

const DesktopIcon = ({ icon: Icon, label, onClick }) => {
  const { playClick } = useSystemSounds();
  
  const handleClick = () => {
    playClick();
    onClick();
  };
  
  return (
    <motion.button
      onClick={handleClick}
      className="flex flex-col items-center space-y-1 p-3 rounded hover:bg-white/10 transition-colors w-24"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Icon className="text-4xl text-white drop-shadow-lg" />
      <span className="text-white text-xs text-center drop-shadow-md">
        {label}
      </span>
    </motion.button>
  );
};

const Desktop = () => {
  const { openWindow, windows, theme } = useDesktopStore();
  const [contextMenu, setContextMenu] = useState(null);
  const { playContextMenu } = useSystemSounds();
  
  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);
  
  const handleContextMenu = (e) => {
    e.preventDefault();
    playContextMenu();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };
  
  const openAboutWindow = () => {
    openWindow({
      title: 'About Me',
      icon: <FaFolder />,
      content: (
        <div className="p-6 text-white">
          <h2 className="text-2xl font-bold mb-4">Welcome to My Portfolio!</h2>
          <p className="mb-4">
            This is a playful Windows 7-themed portfolio experience showcasing modern web development skills.
          </p>
          <p className="mb-4">
            Built with Next.js 15, React 19, Framer Motion, and Zustand.
          </p>
          <div className="mt-6 space-y-2">
            <h3 className="font-semibold mb-2">Features:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Boot sequence with skip option</li>
              <li>System sounds with mute toggle</li>
              <li>Gadgets sidebar (clock, calendar, quotes, media player)</li>
              <li>Theme customizer (Aero Blue, Graphite, Midnight)</li>
              <li>Smooth animations and glass effects</li>
              <li>Mobile-responsive design</li>
              <li>LocalStorage persistence</li>
            </ul>
          </div>
        </div>
      ),
      width: 500,
      height: 400,
    });
  };
  
  const openProjectsWindow = () => {
    openWindow({
      title: 'My Projects',
      icon: <FaCode />,
      content: (
        <div className="p-6 text-white">
          <h2 className="text-2xl font-bold mb-4">Projects</h2>
          <div className="space-y-4">
            <div className="p-4 rounded bg-white/10">
              <h3 className="font-semibold mb-2">3D Art Gallery</h3>
              <p className="text-sm text-white/80">
                An immersive WebGL gallery experience with React Three Fiber
              </p>
            </div>
            <div className="p-4 rounded bg-white/10">
              <h3 className="font-semibold mb-2">Windows 7 Desktop</h3>
              <p className="text-sm text-white/80">
                A nostalgic Windows 7 desktop simulator with modern tech
              </p>
            </div>
            <div className="p-4 rounded bg-white/10">
              <h3 className="font-semibold mb-2">More Coming Soon...</h3>
              <p className="text-sm text-white/80">
                Check back later for more exciting projects!
              </p>
            </div>
          </div>
        </div>
      ),
      width: 600,
      height: 450,
    });
  };
  
  const openGalleryWindow = () => {
    openWindow({
      title: 'Gallery',
      icon: <FaImage />,
      content: (
        <div className="p-6 text-white">
          <h2 className="text-2xl font-bold mb-4">Art Gallery</h2>
          <p className="mb-4">
            Experience my 3D art gallery with immersive WebGL scenes.
          </p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-white/20 hover:bg-white/30 rounded transition-colors"
          >
            Visit 3D Gallery →
          </a>
        </div>
      ),
      width: 400,
      height: 300,
    });
  };
  
  return (
    <div
      className="fixed inset-0 z-10"
      style={{
        background: `
          linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, transparent 100%),
          url('/1.webp')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      onContextMenu={handleContextMenu}
    >
      {/* Desktop Icons */}
      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col md:space-y-2 gap-2 md:gap-0">
        <DesktopIcon icon={FaFolder} label="About Me" onClick={openAboutWindow} />
        <DesktopIcon icon={FaCode} label="Projects" onClick={openProjectsWindow} />
        <DesktopIcon icon={FaImage} label="3D Gallery" onClick={openGalleryWindow} />
        <DesktopIcon 
          icon={FaLinkedin} 
          label="LinkedIn" 
          onClick={() => window.open('https://linkedin.com', '_blank')} 
        />
        <DesktopIcon 
          icon={FaGithub} 
          label="GitHub" 
          onClick={() => window.open('https://github.com', '_blank')} 
        />
        <DesktopIcon 
          icon={FaTwitter} 
          label="Twitter" 
          onClick={() => window.open('https://twitter.com', '_blank')} 
        />
      </div>
      
      {/* Windows */}
      {windows.map((window) => (
        <Window key={window.id} window={window} />
      ))}
      
      {/* Context Menu */}
      {contextMenu && (
        <motion.div
          className="fixed z-50 min-w-48 rounded overflow-hidden"
          style={{
            left: contextMenu.x,
            top: contextMenu.y,
            background: 'var(--win7-glass-bg, rgba(30, 87, 153, 0.95))',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--win7-glass-border, rgba(255, 255, 255, 0.4))',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.1 }}
        >
          <button
            className="w-full px-4 py-2 text-left text-white text-sm hover:bg-white/10 transition-colors"
            onClick={() => setContextMenu(null)}
          >
            Refresh
          </button>
          <button
            className="w-full px-4 py-2 text-left text-white text-sm hover:bg-white/10 transition-colors"
            onClick={() => setContextMenu(null)}
          >
            View
          </button>
          <div className="border-t border-white/20" />
          <button
            className="w-full px-4 py-2 text-left text-white text-sm hover:bg-white/10 transition-colors"
            onClick={() => setContextMenu(null)}
          >
            Personalize
          </button>
        </motion.div>
      )}
      
      {/* Easter Egg - Hidden clickable area */}
      <motion.div
        className="absolute bottom-20 right-4 w-16 h-16 rounded-full opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
        style={{
          background: 'radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%)',
        }}
        whileHover={{ scale: 1.2 }}
        onClick={() => {
          openWindow({
            title: '🎉 Easter Egg!',
            icon: <span>🥚</span>,
            content: (
              <div className="p-6 text-center text-white">
                <div className="text-6xl mb-4">🎊</div>
                <h2 className="text-2xl font-bold mb-2">Congratulations!</h2>
                <p className="text-white/80">
                  You found the hidden easter egg!
                </p>
                <p className="mt-4 text-sm text-white/60">
                  Thanks for exploring this Windows 7 portfolio experience.
                </p>
              </div>
            ),
            width: 400,
            height: 300,
          });
        }}
      />
    </div>
  );
};

export default Desktop;
