"use client";

import React, { useEffect, Suspense } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import Room from './Room';
import Frames from './Frames';
import ControlsWrapper from './ControlsWrapper';
import SkyDome from './SkyDome';
import CeilingGeneral from './CeilingGeneral';
import SkyStarsPlane from './SkyStarsPlane';
import MobileControls from './components/MobileControls';

// Detectar dispositivo móvil
const isMobile = () => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// Componente de fallback simplificado
function SceneFallback() {
  return null; // No mostrar nada mientras carga
}

export default function ThreeGallery() {
  const [isPointerLocked, setIsPointerLocked] = React.useState(false);
  const [handsAlt, setHandsAlt] = React.useState(false);
  const [isMobileDevice, setIsMobileDevice] = React.useState(false);
  const [mobileHandlers, setMobileHandlers] = React.useState(null);
  const canvasRef = React.useRef();

  // Detectar dispositivo móvil al cargar
  useEffect(() => {
    setIsMobileDevice(isMobile());
  }, []);

  useEffect(() => {
    const handlePointerLockChange = () => {
      const locked = document.pointerLockElement !== null;
      setIsPointerLocked(locked);
    };
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    return () => {
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
    };
  }, []);

  useEffect(() => {
    if (!isPointerLocked) return;
    const handleMouseDown = (e) => {
      if (e.button === 2) {
        e.preventDefault();
        setHandsAlt((v) => !v);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isPointerLocked]);

  const handleCanvasCreated = React.useCallback((state) => {
    state.camera.rotation.set(0, 0, 0);
    state.camera.lookAt(0, 1.2, -1);
    // Hacemos que la cámara vea tanto la layer 0 (default) como la 1 (cueva)
    state.camera.layers.enable(1);
    
    // Configuraciones para movimiento más suave
    state.gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    state.gl.shadowMap.enabled = true;
    state.gl.shadowMap.type = require('three').PCFSoftShadowMap;
    
    // Optimizar renderizado para mejor fluidez
    state.gl.outputColorSpace = require('three').SRGBColorSpace;
  }, []);

  // Handler para recibir los handlers móviles del ControlsWrapper
  const handleMobileHandlers = React.useCallback((handlers) => {
    setMobileHandlers(handlers);
  }, []);

  // Efecto para manejar tecla ESC para volver al inicio
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Si presiona ESC y está en pointer lock, primero liberar el puntero
      if (e.code === 'Escape' && isPointerLocked) {
        document.exitPointerLock();
        return;
      }
      // Si presiona ESC dos veces seguidas o Backspace, volver al inicio
      if (e.code === 'Escape' || e.code === 'Backspace') {
        window.location.href = '/';
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPointerLocked]);

  return (
    <>
      <div ref={canvasRef} style={{ width: '100dvw', height: '100dvh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
        <Canvas
          camera={{ position: [0, 1.2, 22.8], fov: 60 }}
          onCreated={handleCanvasCreated}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
            stencil: false,
            depth: true
          }}
          dpr={Math.min(window.devicePixelRatio, 2)}
          frameloop="always"
          performance={{ min: 0.2 }}
        >
          <Suspense fallback={<SceneFallback />}>
            <SkyStarsPlane />

            <SkyDome position={[-400, 0, 10]} scale={[150, 150, 150]} /> 
            <SkyDome position={[400, 0, 10]} scale={[100, 100, 100]} />
            <SkyDome position={[100, 0, -100]} scale={[30, 30, 30]} />
            <SkyDome position={[-120, 80, 200]} scale={[-40, 40, 40]} />
            <SkyDome position={[0, -100, 300]} scale={[-160, 160, 160]} />
            <SkyDome position={[250, 200, -400]} scale={[-25, 25, 25]} />
            <SkyDome position={[-500, 450, 100]} scale={[-35, 35, 35]} />
            <SkyDome position={[0, 400, 0]} scale={[300, 300, 300]} />
            <SkyDome position={[100, -200, 0]} scale={[105, 105, 105]} />

            <ambientLight intensity={.3} color={"white"} position={[0, 0, 0]} />

            {/* Room1 Light/> */}
            <pointLight position={[0, 2.5, 13]} intensity={65} color="#ffffff" distance={12} />
            <pointLight position={[16, 2.5, 13]} intensity={65} color="#ffffff" distance={22} />
            <pointLight position={[35, 2.5, 13]} intensity={65} color="#ffffff" distance={22} />
            <pointLight position={[59, 2.5, 13]} intensity={105} color="#ffffff" distance={32} />
            <pointLight position={[79, 2.5, 13]} intensity={105} color="#ffffff" distance={32} />
            <pointLight position={[99, 2.5, 13]} intensity={105} color="#ffffff" distance={32} />
            {/* Room1 Light/> */}
            <pointLight position={[0, 2.5, 0]} intensity={65} color="#ffffff" distance={12} />
            {/* Room2 Light/> */}

            {/* Hall Light/> */}
            <pointLight position={[119, 1, 13.2]} intensity={40} color="white" distance={30} />

            {/* Goat Light/> */}
            <pointLight position={[9, 14, 0]} intensity={12} color="red" distance={10} />
            <pointLight position={[6.6, 6, -3]} intensity={1} color="red" distance={1} />
            <pointLight position={[6.6, 6, -3]} intensity={3} color="red" distance={5} />

            {/* Platform Light/> */}
            <pointLight position={[-1, -5, 2]} intensity={55} color="red" distance={10} />

            <Room />
            <Frames />
            <CeilingGeneral />
            <ControlsWrapper onMobileHandlers={handleMobileHandlers} />
          </Suspense>
        </Canvas>
      </div>
      
      {/* Botón de volver para desktop */}
      {!isMobileDevice && !isPointerLocked && (
        <div className="fixed top-8 left-8 z-50 pointer-events-auto">
          <button
            onClick={() => window.location.href = '/'}
            className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white/70 text-sm hover:text-white/90 transition-colors flex items-center space-x-2 cursor-pointer"
          >
            <span>←</span>
            <span>Back to Home</span>
          </button>
        </div>
      )}

      {/* Instrucciones de movimiento para desktop */}
      {!isMobileDevice && !isPointerLocked && (
        <div className="fixed top-8 right-8 z-50 pointer-events-auto">
          <div className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white/70 text-sm max-w-xs">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-white/90 font-semibold">🎮 Controls</span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Move:</span>
                <span className="font-mono text-white/90">W A S D</span>
              </div>
              <div className="flex justify-between">
                <span>Look:</span>
                <span className="font-mono text-white/90">MOUSE</span>
              </div>
              <div className="flex justify-between">
                <span>Run:</span>
                <span className="font-mono text-white/90">SHIFT</span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-white/10 text-xs text-yellow-300">
              💡 Click anywhere to start
            </div>
          </div>
        </div>
      )}
      
      {/* Controles móviles fuera del Canvas */}
      {isMobileDevice && mobileHandlers && (
        <MobileControls
          onMovement={mobileHandlers.handleMovement}
          onLook={mobileHandlers.handleLook}
          onSprint={mobileHandlers.handleSprint}
          onReset={mobileHandlers.handleReset}
          isVisible={mobileHandlers.isMobileActive}
        />
      )}
    </>
  );
}
