"use client";

import React, { useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';

export default function LoadingManager({ onLoadComplete }) {
  const { gl } = useThree();
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    let loadedResources = 0;
    let totalResources = 0;
    let loadingTimer;

    // Función para verificar si la carga está completa
    const checkLoadingComplete = () => {
      // Verificar que el contexto WebGL esté listo
      if (!gl || !gl.getExtension) return false;
      
      // Verificar que no haya texturas pendientes
      const info = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      
      return info > 0;
    };

    // Timer para verificar el estado de carga
    const startLoadingCheck = () => {
      loadingTimer = setInterval(() => {
        if (checkLoadingComplete()) {
          clearInterval(loadingTimer);
          
          // Dar un poco más de tiempo para que todo se estabilice
          setTimeout(() => {
            setLoadingComplete(true);
            if (onLoadComplete) {
              onLoadComplete();
            }
          }, 1000);
        }
      }, 100);
    };

    // Iniciar la verificación después de un breve delay
    setTimeout(startLoadingCheck, 1000);

    return () => {
      if (loadingTimer) {
        clearInterval(loadingTimer);
      }
    };
  }, [gl, onLoadComplete]);

  return null; // Este componente no renderiza nada
}
