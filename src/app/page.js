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
        <div className="w-full h-screen">
          <ThreeGallery />
        </div>
      )}
    </div>
  );
}
