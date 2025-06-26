"use client";

import React, { useState, useEffect } from 'react';

export default function DevPanel({ show = false }) {
  const [fps, setFps] = useState(0);
  const [memory, setMemory] = useState(0);

  useEffect(() => {
    if (!show) return;

    let lastTime = performance.now();
    let frameCount = 0;

    const updateStats = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)));
        frameCount = 0;
        lastTime = currentTime;

        // Memoria (si está disponible)
        if (performance.memory) {
          setMemory(Math.round(performance.memory.usedJSHeapSize / 1024 / 1024));
        }
      }
      
      requestAnimationFrame(updateStats);
    };

    updateStats();
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed top-4 left-4 bg-black/80 text-white p-3 rounded-lg font-mono text-sm z-50">
      <div>FPS: {fps}</div>
      {memory > 0 && <div>Memory: {memory}MB</div>}
    </div>
  );
}
