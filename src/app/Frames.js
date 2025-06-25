import { useTexture, Text } from '@react-three/drei';
import React, { Suspense, useState } from 'react';

// Lazy Frame para cargar texturas bajo demanda
const LazyFrame = React.memo((props) => {
  return (
    <Suspense fallback={null}>
      <Frame {...props} />
    </Suspense>
  );
});

function Frame({ url, width = 1.7, height = 1.7, frameColor = '#fff', name, price, buyUrl, hideQR, hidePrice }) {
  const isRelative = url && !url.startsWith('http');
  const texture = useTexture(isRelative ? '/' + url.replace(/^\//, '') : url);
  // QR generado dinámicamente
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(buyUrl)}`;
  const qrTexture = useTexture(qrUrl);
  // Estado para opacidad de la imagen
  const [opacity, setOpacity] = useState(1);
  return (
    <group>
      {/* Marco */}
      <mesh castShadow>
        <boxGeometry args={[width + 0.2, height + 0.2, 0.08]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Imagen */}
      <mesh 
        position={[0, 0, 0.05]}
        onPointerOver={() => setOpacity(0.8)}
        onPointerOut={() => setOpacity(1)}
      >
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} transparent opacity={opacity} />
      </mesh>
      {/* QR alineado al centro a la derecha del cuadro */}
      {!hideQR && (
        <group position={[width/2 + 0.13, 0, 0.09]}>
          <mesh>
            <planeGeometry args={[0.22, 0.22]} />
            <meshStandardMaterial map={qrTexture} />
          </mesh>
        </group>
      )}
      {/* Nombre */}
      <Text
        position={[-width/2, -height/2 - 0.25, 0.09]}
        fontSize={0.10}
        color="white"
        anchorX="left"
        anchorY="middle"
        outlineColor="black"
        outlineWidth={0.02}
        font="/PixelifySans-Regular.ttf"
      >
        {name}
      </Text>
      {/* Precio */}
      {!hidePrice && (
        <Text
          position={[-width/2 , -height/2 - 0.38, 0.09]}
          fontSize={0.08}
          color="green"
          anchorX="left"
          anchorY="middle"
          outlineColor="black"
          outlineWidth={0.02}
          font="/PixelifySans-Bold.ttf"
        >
          {price} tz
        </Text>
      )}
    </group>
  );
}

export default function Frames() {
  // Define cada cuadro con sus propiedades
  const frames = [
    { pos: [-0, 1.2, -3.85], rot: [0, 0, 0], url: '/1.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Atardecer', price: '0.8', buyUrl: 'https://ejemplo.com/compra/1' },
    { pos: [0, 0.7, 25.02], rot: [0, -Math.PI / 1, 0], url: '/vidal.jpg', width: 1, height: 1.3, frameColor: '#fff', name: 'Valentin Vidal', price: '0', buyUrl: 'https://ejemplo.com/compra/2', hideQR: true, hidePrice: true },
    { pos: [125, 1.7, 13], rot: [0, -Math.PI / 2, 0], url: '/2.webp', width: 9, height: 5, frameColor: '#fff', name: 'Montañas', price: '0.1', buyUrl: 'https://ejemplo.com/compra/3' },
    { pos: [-5.95, 1.2, -2], rot: [0, Math.PI / 2, 0], url: '/3.webp', width: 1.7, height: 1.7, frameColor: '#fff', name: 'Ciudad', price: '0.15', buyUrl: 'https://ejemplo.com/compra/4' },
    { pos: [-5.95, 1.2, 2], rot: [0, Math.PI / 2, 0], url: '/4.webp', width: 1.7, height: 1.7, frameColor: '#fff', name: 'Campo', price: '0.25', buyUrl: 'https://ejemplo.com/compra/5' },
    { pos: [5.95, 1, 0.6], rot: [0, -Math.PI / 2, 0], url: '/5.webp', width: 4.2, height: 2.2, frameColor: '#fff', name: 'Marina', price: '0.3', buyUrl: 'https://ejemplo.com/compra/6' },
    { pos: [-5.95, 1.5, 12.5], rot: [0, Math.PI / 2, 0], url: '/6.webp', width: 6, height: 3.6, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/7' },
  ];
  return (
    <group>
      {frames.map((f, i) => (
        <group key={i} position={f.pos} rotation={f.rot}>
          <LazyFrame {...f} />
        </group>
      ))}
    </group>
  );
}
