import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import React, { useState, useRef } from 'react';

const skyImages = [
  '1.webp',
  '2.webp',
  '3.webp',
  '4.webp',
  '5.webp',
  '6.webp',
  '7.webp',
  '8.webp',
  '9.webp',
  '10.webp',
  '11.webp',
];

export default function SkyDome({ position = [0, 10, 0], scale = [-50, 50, 50] }) {
  const [index, setIndex] = useState(0);
  const skyTexture = useTexture(skyImages[index]);
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.02 * delta; // velocidad de giro
    }
  });

  const handleClick = React.useCallback(() => {
    setIndex((prev) => (prev + 1) % skyImages.length);
  }, []);

  return (
    <mesh ref={meshRef} scale={scale} position={position} onClick={handleClick}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial map={skyTexture} side={THREE.BackSide} />
    </mesh>
  );
}
