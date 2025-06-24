"use client";

import React, { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import Room from './Room';
import Frames from './Frames';
import ControlsWrapper from './ControlsWrapper';
import SkyDome from './SkyDome';
import CeilingGeneral from './CeilingGeneral';

import SkyStarsPlane from './SkyStarsPlane';



export default function ThreeGallery() {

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
    // Hacemos que la cámara vea tanto la layer 0 (default) como la 1 (cueva)
    state.camera.layers.enable(1);
  }, []);

  return (
    <div ref={canvasRef} style={{ width: '100dvw', height: '100dvh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 22.8], fov: 60 }}
        onCreated={handleCanvasCreated}
      >
        
        <SkyStarsPlane />
        <SkyDome />
        <SkyDome position={[100, 0, -100]} scale={[30, 30, 30]} />
        <SkyDome position={[-120, 80, 200]} scale={[-40, 40, 40]} />
        <SkyDome position={[0, -100, 300]} scale={[-160, 160, 160]} />
        <SkyDome position={[250, 200, -400]} scale={[-25, 25, 25]} />
        <SkyDome position={[-500, 450, 100]} scale={[-35, 35, 35]} />

        <ambientLight intensity={0.1} color={"white"} position={[0, 0, 0]} />
        {/* Room1 Light/> */}
        <pointLight position={[0, 2.5, 0]} intensity={65} color="#ffffff" distance={12} />
        {/* Room2 Light/> */}
        <pointLight position={[-4.3, 1, 13.1]} intensity={35} color="#ffffff" distance={10} />
        {/* Hall Light/> */}
        <pointLight position={[123, 1, 13.2]} intensity={35} color="white" distance={20} />
        <pointLight position={[42, 1, 13.2]} intensity={35} color="white" distance={6} />
        <pointLight position={[32, 1, 13.2]} intensity={35} color="white" distance={6} />
        <pointLight position={[22, 1, 13.2]} intensity={35} color="white" distance={6} />
        <pointLight position={[12.5, 1, 13.2]} intensity={35} color="white" distance={6} />
        <pointLight position={[8, 1, 13.2]} intensity={10} color="white" distance={9} />
        {/* Goat Light/> */}
        <pointLight position={[9, 14, -3]} intensity={90} color="red" distance={9} />
         <pointLight position={[6.6, 6, -3]} intensity={100} color="red" distance={2} />
         <pointLight position={[6.6, 6, -3]} intensity={3} color="red" distance={5} />

        {/* Platform Light/> */}
        <pointLight position={[-1, -5, 2]} intensity={55} color="red" distance={10} />
        <pointLight position={[5, -4.5, 3]} intensity={55} color="green" distance={10} />
        {/* Platform Space Light/> */}
        <pointLight position={[58, -2, 12]} intensity={65} color="red" distance={14} />
        <pointLight position={[59.7, 2.9, 18.3]} intensity={75} color="green" distance={2} />
        <pointLight position={[54, 1, 13.2]} intensity={35} color="white" distance={16} />
        <pointLight position={[6, -2, 31]} intensity={15} color="red" distance={4} />
        <Room />
        <Frames />
        <CeilingGeneral />
        <ControlsWrapper />
      </Canvas>
    </div>
  );
}
