"use client";

import React from 'react';

export default function ProgressBar({ progress, isVisible = true }) {
  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="h-1 bg-gray-800">
        <div 
          className="h-full transition-all duration-300 ease-out rounded-sm"
          style={{ 
            width: `${progress}%`,
            background: 'linear-gradient(90deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6), rgba(255,255,255,0.9))',
            boxShadow: '0 0 10px rgba(255,255,255,0.4), inset 0 1px 0 rgba(255,255,255,0.8)'
          }}
        ></div>
      </div>
      {progress > 0 && progress < 100 && (
        <div className="absolute top-2 right-4 text-white text-sm font-mono">
          {Math.floor(progress)}%
        </div>
      )}
    </div>
  );
}
