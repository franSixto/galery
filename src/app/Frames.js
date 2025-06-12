import { useTexture } from '@react-three/drei';
import React from 'react';

function Frame({ url, width = 1.7, height = 1.7, frameColor = '#fff' }) {
  const isRelative = url && !url.startsWith('http');
  const texture = useTexture(isRelative ? '/' + url.replace(/^\//, '') : url);
  return (
    <>
      <mesh castShadow>
        <boxGeometry args={[width + 0.2, height + 0.2, 0.08]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </>
  );
}

export default function Frames() {
  // Define cada cuadro con sus propiedades
  const frames = [
    { pos: [-4, 1.2, -3.95], rot: [0, 0, 0], url: '/1.jpeg', width: 3, height: 1.7, frameColor: '#fff' },
    { pos: [0, 1.2, -3.95], rot: [0, 0, 0], url: '/vidal.jpg', width: 1, height: 1.3, frameColor: '#fff' },
    { pos: [4, .9, -3], rot: [0, 0, 0], url: '/2.jpeg', width: 2.5, height: 2, frameColor: '#fff' },
    { pos: [-5.95, 1.2, -2], rot: [0, Math.PI / 2, 0], url: '/3.jpeg', width: 1.7, height: 1.7, frameColor: '#fff' },
    { pos: [-5.95, 1.2, 2], rot: [0, Math.PI / 2, 0], url: '/4.jpeg', width: 1.7, height: 1.7, frameColor: '#fff' },
    { pos: [5.95, 1.2, -2], rot: [0, -Math.PI / 2, 0], url: '/5.jpeg', width: 1.7, height: 1.7, frameColor: '#fff' },
    { pos: [5.95, 1.2, 2], rot: [0, -Math.PI / 2, 0], url: '/6.jpeg', width: 1.7, height: 1.7, frameColor: '#fff' },
  ];
  return (
    <group>
      {frames.map((f, i) => (
        <group key={i} position={f.pos} rotation={f.rot}>
          <Frame url={f.url} width={f.width} height={f.height} frameColor={f.frameColor} />
        </group>
      ))}
    </group>
  );
}
