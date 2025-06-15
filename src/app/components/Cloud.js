import { useGLTF } from '@react-three/drei';
import React from 'react';

export default function Cloud({ position = [0, 5, 0], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/cumulus-clouds.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}
