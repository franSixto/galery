import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import React, { useRef, useEffect } from 'react';

export default function SkyStarsPlane() {
  // Cargar la textura de estrellas
  const texture = useTexture('sky-stars.webp');
  const meshRef = useRef();

  // Repetir la textura 4 veces en la esfera
  useEffect(() => {
    if (texture) {
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(3, 3); // 2x horizontal, 2x vertical = 4 veces
      texture.needsUpdate = true;
    }
  }, [texture]);

  // Esfera gigante, mitad visible a 45 grados hacia el frente
  return (
    <mesh ref={meshRef} scale={[900, 900, 900]} position={[0, 0, 0]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshBasicMaterial 
        map={texture} 
        side={THREE.BackSide} 
        transparent={true} 
        opacity={1}
      />
    </mesh>
  );
}
