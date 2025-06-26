"use client";

import React, { useState, useEffect } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('Iniciando experiencia...');
  const [particles, setParticles] = useState([]);

  const stages = [
    { text: 'Igniting the cosmic journey...', duration: 800 },
    { text: 'Weaving stardust into textures...', duration: 1200 },
    { text: 'Summoning celestial 3D models...', duration: 1000 },
    { text: 'Shaping galactic geometries...', duration: 800 },
    { text: 'Harmonizing the universe...', duration: 600 },
    { text: 'The portal is ready. Step in!', duration: 400 }
  ];

  useEffect(() => {
    // Generar partículas solo en el cliente
    const particleData = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 4,
      extraDelay: Math.random() * 2
    }));

    setParticles(particleData);

    let currentStage = 0;
    let currentProgress = 0;

    const runStage = () => {
      if (currentStage >= stages.length) {
        setProgress(100);
        setTimeout(onComplete, 500);
        return;
      }

      const stageInfo = stages[currentStage];
      setStage(stageInfo.text);

      const stepProgress = 100 / stages.length;
      const targetProgress = (currentStage + 1) * stepProgress;

      const progressInterval = setInterval(() => {
        currentProgress += Math.random() * 4 + 2;
        if (currentProgress >= targetProgress) {
          currentProgress = targetProgress;
          clearInterval(progressInterval);
          currentStage++;
          setTimeout(runStage, 150);
        }
        setProgress(Math.min(currentProgress, targetProgress));
      }, 50);
    };

    setTimeout(runStage, 300);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="text-center space-y-8 px-8 max-w-lg w-full">
        {/* Logo o título */}
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Oficina Artis<br /> Welcoms you
          </h2>
          <div className="w-16 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        {/* Spinner de carga */}
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 border-4 border-gray-700 rounded-full"></div>
          <div
            className="absolute inset-0 border-4 border-transparent border-t-white rounded-full animate-spin"
            style={{ animationDuration: '1s' }}
          ></div>
          <div
            className="absolute inset-2 border-2 border-gray-600 rounded-full"
          ></div>
          <div
            className="absolute inset-2 border-2 border-transparent border-t-gray-400 rounded-full animate-spin"
            style={{ animationDuration: '2s', animationDirection: 'reverse' }}
          ></div>
        </div>

        {/* Barra de progreso */}
        <div className="space-y-4">
          <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Porcentaje */}
          <div className="text-2xl font-mono text-white font-bold">
            {Math.floor(progress)}%
          </div>
        </div>

        {/* Texto de estado */}
        <div className="space-y-2">
          <p className="text-lg text-gray-300 min-h-[1.5rem] transition-opacity duration-300">
            {stage}
          </p>

          <div className="flex justify-center space-x-1">
            <div
              className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"
              style={{ animationDelay: '0s' }}
            ></div>
            <div
              className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"
              style={{ animationDelay: '0.2s' }}
            ></div>
            <div
              className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"
              style={{ animationDelay: '0.4s' }}
            ></div>
          </div>
        </div>

        {/* Consejo */}
        <div className="pt-4">
          <p className="text-sm text-gray-500 italic">
            {progress >= 100
              ? 'Preparing the cosmic environment...'
              : 'Tip: Let your imagination guide you through the stars'}
          </p>
        </div>
      </div>

      {/* Efectos de fondo - Solo renderizar en el cliente */}
      {particles.length > 0 && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-20"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                animation: `float 4s infinite ease-in-out ${particle.extraDelay}s`,
              }}
            ></div>
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-20px) scale(1.1);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}
