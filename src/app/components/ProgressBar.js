"use client";

import React from 'react';

export default function ProgressBar({ progress, isVisible = true }) {
  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="h-1 bg-gray-800">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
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
