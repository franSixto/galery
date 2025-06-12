"use client";

import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import Room from './Room';
import Frames from './Frames';
import ControlsWrapper from './ControlsWrapper';
import SkyDome from './SkyDome';
import CeilingGeneral from './CeilingGeneral';
// import FPSHands from './FPSHands'; // Si lo necesitas

export default function ThreeGallery() {
  const [handsAlt, setHandsAlt] = React.useState(false);
  const [isPointerLocked, setIsPointerLocked] = React.useState(false);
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
  }, []);

  return (
    <div ref={canvasRef} style={{ width: '100dvw', height: '100dvh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 0], fov: 60 }}
        onCreated={handleCanvasCreated}
      >
        <SkyDome />
        <ambientLight intensity={0.2} position={[0, 0, 0]} />
        <pointLight position={[0, 2, -2.9]} intensity={5} color="#ff00ff" />
        <pointLight position={[-5.5, 2, -3.6]} intensity={50} color="#00ffff" shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <pointLight position={[0, 3, 0]} intensity={5} color="#ffffff" />
        <pointLight position={[3.8, 2.3, -2.9]} intensity={5} color="#ff0000" />
        <pointLight position={[1.8, 2.3, 2.9]} intensity={5} color="#0000ff" />
        <pointLight position={[-1.8, 2.3, 2.9]} intensity={5} color="#ff0000" />
        <Room />
        <Frames />
        <CeilingGeneral />
        {/* <FPSHands alternate={handsAlt} /> */}
        <ControlsWrapper />
      </Canvas>
    </div>
  );
}
