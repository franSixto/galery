import { useGLTF } from '@react-three/drei';
import React from 'react';

export default function CyberpunkPlatform({ position = [0, -1.9, 0], scale = [3, 3, 3] }) {
  const { scene } = useGLTF('/cyberpunk-platform.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} />;
}
