import { useGLTF } from '@react-three/drei';
import React from 'react';

export default function Plant({ model = 1, position = [0, 0, 0], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF(`/plant-${model}.glb`);
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}
