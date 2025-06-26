"use client";

import React, { useState } from 'react';
import ThreeGallery from "./ThreeGallery";
import IntroScreen from "./components/IntroScreen";
import LoadingScreen from "./components/LoadingScreen";

export default function Home() {
  const [appState, setAppState] = useState('intro'); // 'intro', 'loading', 'gallery'

  const handleEnterGallery = () => {
    setAppState('loading');
  };

  const handleLoadingComplete = () => {
    setAppState('gallery');
  };

  return (
    <div className="relative">
      {appState === 'intro' && (
        <IntroScreen onEnter={handleEnterGallery} />
      )}
      
      {appState === 'loading' && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}
      
      {appState === 'gallery' && (
        <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
          <ThreeGallery />
        </div>
      )}
    </div>
  );
}
