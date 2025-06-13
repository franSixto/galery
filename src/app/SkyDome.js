import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import React, { useState, useRef } from 'react';

const skyImages = [
  '3.jpeg',
  '4.jpeg',
  '5.jpeg',
  '6.jpeg',
  '7.jpg',
  '8.jpg',
  '9.jpg',
];

export default function SkyDome() {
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
    <mesh ref={meshRef} scale={[-50, 50, 50]} position={[0, 10, 0]} onClick={handleClick}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial map={skyTexture} side={THREE.BackSide} />
    </mesh>
  );
}
