"use client";

import React, { useEffect, Suspense } from 'react';
import { Canvas, useThree } from '@react-three/fiber';

// Lazy imports para optimizar la carga inicial
const Room = React.lazy(() => import('./Room'));
const Frames = React.lazy(() => import('./Frames'));
const ControlsWrapper = React.lazy(() => import('./ControlsWrapper'));
const SkyDome = React.lazy(() => import('./SkyDome'));
const CeilingGeneral = React.lazy(() => import('./CeilingGeneral'));
const SkyStarsPlane = React.lazy(() => import('./SkyStarsPlane'));

// Componente de fallback mientras cargan los elementos
function SceneFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#333" />
    </mesh>
  );
}

export default function ThreeGallery() {
  const [isPointerLocked, setIsPointerLocked] = React.useState(false);
  const [handsAlt, setHandsAlt] = React.useState(false);
  const canvasRef = React.useRef();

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
  }, []);

  return (
    <div ref={canvasRef} style={{ width: '100dvw', height: '100dvh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 1.2, 22.8], fov: 60 }}
        onCreated={handleCanvasCreated}
        gl={{ 
          antialias: true,
          alpha: false,
          powerPreference: "high-performance"
        }}
        dpr={Math.min(window.devicePixelRatio, 2)}
      >
        <Suspense fallback={<SceneFallback />}>
          <SkyStarsPlane />
          
          <SkyDome />
          <SkyDome position={[100, 0, -100]} scale={[30, 30, 30]} />
          <SkyDome position={[-120, 80, 200]} scale={[-40, 40, 40]} />
          <SkyDome position={[0, -100, 300]} scale={[-160, 160, 160]} />
          <SkyDome position={[250, 200, -400]} scale={[-25, 25, 25]} />
          <SkyDome position={[-500, 450, 100]} scale={[-35, 35, 35]} />

          <ambientLight intensity={.3} color={"white"} position={[0, 0, 0]} />
           
           {/* Room1 Light/> */}
          <pointLight position={[0, 2.5, 13]} intensity={65} color="#ffffff" distance={12} />
          <pointLight position={[16, 2.5, 13]} intensity={65} color="#ffffff" distance={22} />
          <pointLight position={[35, 2.5, 13]} intensity={65} color="#ffffff" distance={22} />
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
          <ControlsWrapper />
        </Suspense>
      </Canvas>
    </div>
  );
}
