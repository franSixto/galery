import { useGLTF } from '@react-three/drei';
import React from 'react';

export default function Board({ position = [-6, 1.5, 4], scale = [6, 3, 1], rotation = [0, Math.PI / 8, 0] }) {
  const { scene } = useGLTF('/board.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}
