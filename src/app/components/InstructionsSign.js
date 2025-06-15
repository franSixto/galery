import { Text } from '@react-three/drei';
import React from 'react';

export default function InstructionsSign({ position = [0, 2, 17.5], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const fontUrl = '/Pixelify_Sans/PixelifySans-VariableFont_wght.ttf';
  return (
    <group position={position} scale={scale} rotation={rotation}>
      <mesh>
        <planeGeometry args={[2.2, 2.2]} />
        <meshStandardMaterial color="#222" opacity={0} transparent />
      </mesh>
      <Text
        font={fontUrl}
        fontSize={0.12}
        color="#fff"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.3}
        position={[0, 0, 0.01]}
        outlineColor="#000"
        outlineWidth={0.02}
      >
        {`Bienvenido a la Galería de Valentin Vidal\n\n- Usa WASD para moverte\n\n- Mouse para mirar\n\n- Usa tu celular para escanear la dirección en el QR para adquirir una pieza de arte.\n\n- Hecho en colaboración con Fran Sixto. fransixto.com.ar`}
      </Text>
    </group>
  );
}
