import { useGLTF } from '@react-three/drei';
import React from 'react';
import * as THREE from 'three';

export default function Curtain({ position = [0, -1.9, 0], scale = [3, 3, 3], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/curtain.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  React.useEffect(() => {
    cloned.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.color = new THREE.Color('red');
        child.material.needsUpdate = true;
      }
    });
  }, [cloned]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}
