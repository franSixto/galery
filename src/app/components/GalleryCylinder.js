import { useTexture } from '@react-three/drei';
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function GalleryCylinder({
  images = ['/1.webp', '/2.webp', '/3.webp', '/4.webp'],
  position = [0, 1, 3],
  scale = [1, 1, 1],
  rotation = [0, 0, 0],
  speed = 0.0005,
  direction = 1 // 1 para sentido actual, -1 para inverso
}) {
  const textures = useTexture(images);
  const cylinderGroup = useRef();
  useFrame(() => {
    if (cylinderGroup.current) {
      cylinderGroup.current.rotation.z += speed * direction;
    }
  });
  return (
    <group ref={cylinderGroup} position={position} scale={scale} rotation={rotation}>
      {textures.map((tex, i) => (
        <mesh key={i} rotation={[Math.PI/2, Math.PI, 0]}>
          <cylinderGeometry args={[2.2, 2.2, 6, 64, 1, true, (i/textures.length)*Math.PI*2, (1/textures.length)*Math.PI*2]} />
          <meshStandardMaterial map={tex} side={2} />
        </mesh>
      ))}
    </group>
  );
}
