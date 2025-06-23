import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import React, { useRef } from 'react';

export default function BlackHolePlane() {
  // Cargar la textura del agujero negro
  const texture = useTexture('black-hole.webp');
  const meshRef = useRef();

  // El SkyDome tiene scale [-50, 50, 50], así que el plano será aún más grande
  // Lo colocamos detrás del SkyDome en el eje Z
  return (
    <mesh ref={meshRef} position={[-300, 45, -45]} rotation={[0, -Math.PI / 2, 0]}>
      <planeGeometry args={[1920, 1080]} />
      <meshBasicMaterial 
        map={texture} 
        side={THREE.DoubleSide} 
        transparent={true} 
        opacity={1} // Opacidad máxima válida
      />
    </mesh>
  );
}
