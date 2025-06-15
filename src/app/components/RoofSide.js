import { useGLTF } from '@react-three/drei';
import React from 'react';

export default function RoofSide({ position = [0, 5, 0], scale = [10, 1, 10], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/roof-side.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}
