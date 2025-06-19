import { useGLTF } from '@react-three/drei';
import React, { useMemo } from 'react';

export default function Arch({ position = [0, 0, 0], scale = [1, 1, 1], rotation = [0, 0, 0], color = '#ff6600' }) {
  const { scene } = useGLTF('/arch.glb');
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material && child.material.isMeshStandardMaterial) {
          child.material.color.set(color);
          child.material.needsUpdate = true;
        }
      }
    });
    return c;
  }, [scene, color]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}
