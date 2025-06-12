import React from 'react';
import { useGLTF, useFrame } from '@react-three/drei';

export default function FPSHands({ alternate }) {
  const { scene } = useGLTF('/makarov.glb');
  useFrame(({ camera }) => {
    if (scene) {
      scene.position.copy(camera.position);
      scene.rotation.copy(camera.rotation);
      scene.rotateY(Math.PI);
      scene.rotateZ(0);
      scene.rotateX(0);
      scene.translateY(-0.7);
      scene.translateZ(-0.6);
      if (alternate) {
        scene.translateY(0.09);
        scene.translateZ(-0.35);
        scene.translateX(0.105);
        scene.rotateZ(0.097);
        scene.rotateX(-0.013);
        scene.rotateY(0.05);
      }
    }
  });
  return <primitive object={scene} />;
}
