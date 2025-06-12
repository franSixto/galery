import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function SkyDome() {
  const skyTexture = useTexture('3.jpeg');
  return (
    <mesh scale={[-50, 50, 50]} position={[0, 10, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial map={skyTexture} side={THREE.BackSide} />
    </mesh>
  );
}
