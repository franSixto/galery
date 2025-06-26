"use client";

import { useState, useEffect, useRef } from 'react';
import { useProgress } from '@react-three/drei';

export function useProgressiveLoading() {
  const { active, progress, errors, item, loaded, total } = useProgress();
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [loadingStage, setLoadingStage] = useState('Iniciando experiencia...');
  const startTimeRef = useRef(Date.now());
  const intervalRef = useRef(null);
  
  const stages = [
    { min: 0, max: 20, text: 'Iniciando experiencia...' },
    { min: 20, max: 40, text: 'Cargando texturas...' },
    { min: 40, max: 60, text: 'Cargando modelos 3D...' },
    { min: 60, max: 80, text: 'Construyendo geometrías...' },
    { min: 80, max: 95, text: 'Optimizando rendimiento...' },
    { min: 95, max: 100, text: '¡Experiencia lista!' }
  ];

  useEffect(() => {
    // Progreso combinado: real cuando está disponible, simulado como fallback
    const updateProgress = () => {
      const elapsedTime = Date.now() - startTimeRef.current;
      let currentProgress = 0;
      
      if (total > 0) {
        // Usar progreso real de Three.js
        currentProgress = Math.min((loaded / total) * 100, 100);
      } else {
        // Simular progreso basado en tiempo (fallback)
        currentProgress = Math.min((elapsedTime / 5000) * 100, 95);
      }
      
      setLoadingProgress(prev => Math.max(prev, currentProgress));
      
      // Actualizar etapa
      const currentStage = stages.find(stage => 
        currentProgress >= stage.min && currentProgress < stage.max
      ) || stages[stages.length - 1];
      
      setLoadingStage(currentStage.text);
      
      // Verificar si está completo
      if (currentProgress >= 100 || (currentProgress >= 95 && !active)) {
        clearInterval(intervalRef.current);
        setLoadingProgress(100);
        setLoadingStage('¡Experiencia lista!');
        setTimeout(() => {
          setIsReady(true);
        }, 800);
      }
    };

    // Iniciar actualización cada 100ms
    intervalRef.current = setInterval(updateProgress, 100);
    
    // Fallback de seguridad - completar después de 8 segundos máximo
    const fallbackTimer = setTimeout(() => {
      if (!isReady) {
        clearInterval(intervalRef.current);
        setLoadingProgress(100);
        setLoadingStage('¡Completado!');
        setTimeout(() => {
          setIsReady(true);
        }, 500);
      }
    }, 8000);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(fallbackTimer);
    };
  }, [active, loaded, total, isReady]);

  return { 
    loadingProgress: Math.min(Math.max(loadingProgress, 0), 100), 
    isReady, 
    loadingStage,
    activeLoads: active,
    totalItems: total,
    loadedItems: loaded,
    errors
  };
}
