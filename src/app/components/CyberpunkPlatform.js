import { useGLTF } from '@react-three/drei';
import React, { useRef, useEffect } from 'react';

export default function CyberpunkPlatform({ position = [0, -1.9, 0], scale = [3, 3, 3], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/cyberpunk-platform.glb');
  // Clonar la escena para permitir múltiples instancias independientes
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  const meshRef = useRef();

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.rotation.set(...rotation);
    }
  }, [rotation]);

  return <primitive ref={meshRef} object={cloned} position={position} scale={scale} />;
}
