import { Text } from '@react-three/drei';
import React from 'react';

export default function Señaletica({ señales = [] }) {
  const fontUrl = '/Pixelify_Sans/PixelifySans-VariableFont_wght.ttf';
  return (
    <group>
      {señales.map((s, i) => (
        <group key={i} position={s.position} rotation={s.rotation}>
          <Text
            font={fontUrl}
            fontSize={0.7}
            color="#ff0000"
            anchorX="right"
            anchorY="top"
            position={[-0.2, 0.5, 0]}
            bevelEnabled
            bevelSize={0.03}
            bevelThickness={0.03}
            depth={0.12}
            outlineColor="#000"
            outlineWidth={0.08}
          >
            {s.numero}
          </Text>
          <Text
            font={fontUrl}
            fontSize={0.35}
            color="#fff"
            anchorX="left"
            anchorY="middle"
            position={[0, 0.2, 0]}
            bevelEnabled
            bevelSize={0.02}
            bevelThickness={0.02}
            depth={0.08}
            outlineColor="#000"
            outlineWidth={0.06}
          >
            {s.titulo}
          </Text>
          <Text
            font={fontUrl}
            fontSize={0.18}
            color="#bdbdbd"
            anchorX="left"
            anchorY="top"
            position={[0, -0, 0]}
            bevelEnabled
            bevelSize={0.01}
            bevelThickness={0.01}
            depth={0.04}
            outlineColor="#000"
            outlineWidth={0.03}
          >
            {s.subtitulo}
          </Text>
        </group>
      ))}
    </group>
  );
}
