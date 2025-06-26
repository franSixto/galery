"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('Iniciando experiencia...');
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [backgroundImages] = useState([
    '/1.webp', '/2.webp', '/3.webp', '/4.webp', '/5.webp', 
    '/6.webp', '/7.webp', '/8.webp', '/9.webp', '/10.webp', '/11.webp'
  ]);

  const stages = [
    { text: 'Cargando experiencia...', duration: 800 },
    { text: 'Preparando galería...', duration: 1200 },
    { text: 'Configurando espacio...', duration: 1000 },
    { text: 'Últimos detalles...', duration: 800 },
    { text: 'Casi listo...', duration: 600 },
    { text: 'Bienvenido', duration: 400 }
  ];

  useEffect(() => {
    // Aparecer después de un breve delay
    setTimeout(() => setIsVisible(true), 100);

    let currentStage = 0;
    let totalDuration = stages.reduce((acc, stage) => acc + stage.duration, 0);
    let elapsedTime = 0;

    const updateProgress = () => {
      if (currentStage >= stages.length) {
        setProgress(100);
        setTimeout(onComplete, 800);
        return;
      }

      const stageInfo = stages[currentStage];
      setStage(stageInfo.text);
      setCurrentStageIndex(currentStage);

      // Progreso suave y continuo basado en tiempo total
      const progressInterval = setInterval(() => {
        elapsedTime += 50; // Incremento cada 50ms
        const overallProgress = Math.min((elapsedTime / totalDuration) * 100, 100);
        setProgress(overallProgress);

        // Cambiar al siguiente stage cuando corresponda
        let accumulatedTime = 0;
        let nextStageIndex = 0;
        for (let i = 0; i <= currentStage; i++) {
          accumulatedTime += stages[i].duration;
          if (elapsedTime >= accumulatedTime && i < stages.length - 1) {
            nextStageIndex = i + 1;
          }
        }

        if (nextStageIndex > currentStage) {
          currentStage = nextStageIndex;
          setStage(stages[currentStage].text);
          setCurrentStageIndex(currentStage);
        }

        if (overallProgress >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 800);
        }
      }, 50);

      return () => clearInterval(progressInterval);
    };

    setTimeout(updateProgress, 500);
  }, [onComplete]);

  // Variantes de animación
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.div 
      className={`fixed inset-0 bg-black flex items-center justify-center z-50 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Mosaico de imágenes de la galería como fondo atenuado */}
      <div className="fixed inset-0 grid grid-cols-6 grid-rows-4 opacity-15 pointer-events-none">
        {Array.from({ length: 24 }).map((_, index) => {
          const imgIndex = index % backgroundImages.length;
          return (
            <motion.div
              key={index}
              className="bg-cover bg-center"
              style={{ backgroundImage: `url('${backgroundImages[imgIndex]}')` }}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 1.5, 
                delay: (index % 6) * 0.1,
                ease: "easeOut" 
              }}
            />
          );
        })}
      </div>
      
      {/* Overlay sutil para garantizar legibilidad */}
      <div className="fixed inset-0 bg-black/60 pointer-events-none" />

      <motion.div 
        className="text-center space-y-8 px-8 max-w-lg w-full relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo/Título minimalista */}
        <motion.div className="space-y-6" variants={itemVariants}>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white" 
            style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
          >
            Officina Artis
          </motion.h2>
          
        </motion.div>

        {/* Spinner minimalista */}
        <motion.div 
          className="relative flex justify-center items-center"
          variants={itemVariants}
        >
          <div className="relative w-12 h-12">
            {/* Círculo base */}
            <div className="absolute inset-0 border-2 border-gray-700 rounded-full"></div>
            
            {/* Círculo animado */}
            <div className="absolute inset-0 border-2 border-transparent border-t-white rounded-full animate-spin" />
          </div>
        </motion.div>

        {/* Barra de progreso en blanco */}
        <motion.div className="space-y-6" variants={itemVariants}>
          <div className="relative w-full bg-gray-800 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full bg-white rounded-full relative"
              style={{ width: `${progress}%` }}
              transition={{ 
                duration: 0.5, 
                ease: "easeOut",
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
            >
              {/* Efecto de brillo sutil */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/60 to-transparent"
                animate={{ x: ["-200%", "200%"] }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  repeatDelay: 0.5 
                }}
              />
            </motion.div>
          </div>

          {/* Porcentaje */}
          <motion.div 
            className="text-2xl font-mono text-white font-bold"
            animate={{ 
              scale: [1, 1.02, 1],
            }}
            transition={{ 
              duration: 0.3,
              ease: "easeOut"
            }}
          >
            {Math.floor(progress)}%
          </motion.div>
        </motion.div>

        {/* Texto de estado minimalista */}
        <motion.div className="space-y-4" variants={itemVariants}>
          <AnimatePresence mode="wait">
            <motion.p 
              key={stage}
              className="text-lg text-gray-300 min-h-[1.5rem] font-light"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {stage}
            </motion.p>
          </AnimatePresence>

          {/* Indicadores de carga simples */}
          <div className="flex justify-center space-x-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 bg-white rounded-full"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 1, 0.4]
                }}
                transition={{ 
                  duration: 1.2, 
                  repeat: Infinity, 
                  delay: i * 0.2 
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
