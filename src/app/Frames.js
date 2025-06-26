import { useTexture, Text } from '@react-three/drei';
import React, { Suspense, useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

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
  return (
    <group>
      {/* Marco */}
      <mesh castShadow>
        <boxGeometry args={[width + 0.2, height + 0.2, 0.08]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Imagen */}
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} transparent opacity={1} />
      </mesh>
      {/* QR alineado al centro a la derecha del cuadro - TEMPORALMENTE OCULTO */}
      {false && !hideQR && (
        <group position={[width/2 + 0.3, 0, 0.29]}>
          <mesh>
            <planeGeometry args={[0.32, 0.32]} />
            <meshStandardMaterial map={qrTexture} />
          </mesh>
        </group>
      )}
      {/* Nombre - TEMPORALMENTE OCULTO */}
      {false && (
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
      )}
      {/* Precio - TEMPORALMENTE OCULTO */}
      {false && !hidePrice && (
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

// Componente para animar flotación aleatoria y lenta
function FloatingFrame({ basePosition, rotation, children, floatSeed = 0 }) {
  const groupRef = useRef();
  // Guardar la rotación base para no perder la orientación original
  const baseRot = useRef(rotation ? [...rotation] : [0, 0, 0]);
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      // Movimiento aleatorio y lento en Y, X y Z
      groupRef.current.position.y = basePosition[1] + Math.sin(t * 0.25 + floatSeed) * 0.5;
      groupRef.current.position.x = basePosition[0] + Math.sin(t * 0.18 + floatSeed * 2) * 0.3;
      groupRef.current.position.z = basePosition[2] + Math.cos(t * 0.22 + floatSeed * 3) * 0.3;
      // Mantener la rotación base y sumar la animación
      groupRef.current.rotation.x = baseRot.current[0] + Math.cos(t * 0.11 + floatSeed) * 0.04;
      groupRef.current.rotation.y = baseRot.current[1] + Math.sin(t * 0.13 + floatSeed) * 0.07;
      groupRef.current.rotation.z = baseRot.current[2] + Math.sin(t * 0.17 + floatSeed) * 0.07;
    }
  });
  return (
    <group ref={groupRef} position={basePosition} rotation={rotation}>
      {children}
    </group>
  );
}

export default function Frames() {
  // Define cada cuadro con sus propiedades
  const frames = [
    // Cuadros estaticos
    { pos: [-0, 1.2, -3.85], rot: [0, 0, 0], url: '/1.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Atardecer', price: '0.8', buyUrl: 'https://ejemplo.com/compra/1' },
    { pos: [0, 0.7, 25.02], rot: [0, -Math.PI / 1, 0], url: '/vidal.webp', width: 1, height: 1.3, frameColor: '#fff', name: 'Valentin Vidal', price: '0', buyUrl: 'https://ejemplo.com/compra/2', hideQR: true, hidePrice: true },
    { pos: [120, 1.7, 13], rot: [0, -Math.PI / 2, 0], url: '/2.webp', width: 6, height: 4, frameColor: '#fff', name: 'Montañas', price: '0.1', buyUrl: 'https://ejemplo.com/compra/3' },
    { pos: [-5.95, 1.2, -2], rot: [0, Math.PI / 2, 0], url: '/3.webp', width: 1.7, height: 1.7, frameColor: '#fff', name: 'Ciudad', price: '0.15', buyUrl: 'https://ejemplo.com/compra/4' },
    { pos: [-5.95, 1.2, 2], rot: [0, Math.PI / 2, 0], url: '/4.webp', width: 1.7, height: 1.7, frameColor: '#fff', name: 'Campo', price: '0.25', buyUrl: 'https://ejemplo.com/compra/5' },
    { pos: [5.95, 1, 0.6], rot: [0, -Math.PI / 2, 0], url: '/5.webp', width: 4.2, height: 2.2, frameColor: '#fff', name: 'Marina', price: '0.3', buyUrl: 'https://ejemplo.com/compra/6' },
    { pos: [-5.95, 1.5, 12.5], rot: [0, Math.PI / 2, 0], url: '/6.webp', width: 6, height: 3.6, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/7' },
    // Cuadros pasillo
    { pos: [13, 1, 10], rot: [0, 0, 0], url: '/1.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Atardecer', price: '0.8', buyUrl: 'https://ejemplo.com/compra/1' },
    { pos: [19, 1.7, 10], rot: [Math.PI / 7, 0, 0], url: '/7.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Montañas', price: '0.1', buyUrl: 'https://ejemplo.com/compra/3' },
    { pos: [25, 3.6, 11], rot: [Math.PI / 4, 0, 0], url: '/8.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Ciudad', price: '0.15', buyUrl: 'https://ejemplo.com/compra/4' },
    { pos: [32, 4, 12], rot: [Math.PI / 2.5, 0, 0], url: '/9.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Campo', price: '0.25', buyUrl: 'https://ejemplo.com/compra/5' },
    { pos: [38, 4, 13], rot: [Math.PI / 2, 0, 0], url: '/10.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Marina', price: '0.3', buyUrl: 'https://ejemplo.com/compra/6' },
    { pos: [54, 4, 12.5], rot: [Math.PI / 2, 0, 0], url: '/11.webp', width: 6, height: 3.6, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/7' },
    
    { pos: [14, 1, 16], rot: [0, Math.PI, 0], url: '/2.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Atardecer', price: '0.8', buyUrl: 'https://ejemplo.com/compra/1' },
    { pos: [19, 0, 16], rot: [Math.PI / 7, Math.PI, 0], url: '/4.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Montañas', price: '0.1', buyUrl: 'https://ejemplo.com/compra/3' },
    { pos: [25, -1, 15], rot: [Math.PI / 4, Math.PI, 0], url: '/6.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Ciudad', price: '0.15', buyUrl: 'https://ejemplo.com/compra/4' },
    { pos: [32, -2, 14], rot: [Math.PI / 2.5, Math.PI, 0], url: '/7.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Campo', price: '0.25', buyUrl: 'https://ejemplo.com/compra/5' },
    { pos: [38, -2, 13], rot: [Math.PI / 2, Math.PI, 0], url: '/9.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Marina', price: '0.3', buyUrl: 'https://ejemplo.com/compra/6' },
    { pos: [54, 4, 12.5], rot: [Math.PI / 2, Math.PI, 0], url: '/1.webp', width: 6, height: 3.6, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/7' },
    // flotantes
    { pos: [63, 1, 7], rot: [0, 0, 0], url: '/11.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Atardecer', price: '0.8', buyUrl: 'https://ejemplo.com/compra/1', floating: true },
    { pos: [69, 1.2, 7], rot: [0 , 0, 0], url: '/10.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Montañas', price: '0.1', buyUrl: 'https://ejemplo.com/compra/3', floating: true },
    { pos: [75, 1.4, 8], rot: [0 , 0, 0], url: '/3.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Ciudad', price: '0.15', buyUrl: 'https://ejemplo.com/compra/4', floating: true },
    { pos: [81, 1.6, 8], rot: [0, 0, 0], url: '/4.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Campo', price: '0.25', buyUrl: 'https://ejemplo.com/compra/5', floating: true },
    { pos: [87, 1.4, 8], rot: [0 , 0, 0], url: '/5.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Marina', price: '0.3', buyUrl: 'https://ejemplo.com/compra/6', floating: true },
    { pos: [95, 1.2, 9], rot: [0, 0, 0], url: '/8.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/7', floating: true },
    { pos: [103, 1, 9], rot: [0, 0, 0], url: '/9.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/9', floating: true },
    
    { pos: [63, 1, 18], rot: [0, Math.PI, 0], url: '/1.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Atardecer', price: '0.8', buyUrl: 'https://ejemplo.com/compra/1', floating: true },
    { pos: [69, 1.2, 18], rot: [0, Math.PI, 0], url: '/2.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Montañas', price: '0.1', buyUrl: 'https://ejemplo.com/compra/3', floating: true },
    { pos: [75, 1.4, 19], rot: [0, Math.PI, 0], url: '/3.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Ciudad', price: '0.15', buyUrl: 'https://ejemplo.com/compra/4', floating: true },
    { pos: [81, 1.6, 19], rot: [0, Math.PI, 0], url: '/4.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Campo', price: '0.25', buyUrl: 'https://ejemplo.com/compra/5', floating: true },
    { pos: [87, 1.4, 19], rot: [0, Math.PI, 0], url: '/5.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Marina', price: '0.3', buyUrl: 'https://ejemplo.com/compra/6', floating: true },
    { pos: [95, 1.2, 20], rot: [0, Math.PI, 0], url: '/6.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/7', floating: true },
    { pos: [103, 1, 20], rot: [0, Math.PI, 0], url: '/9.webp', width: 4.5, height: 2.5, frameColor: '#fff', name: 'Miniatura', price: '0.15', buyUrl: 'https://ejemplo.com/compra/9', floating: true },
  ];
  return (
    <group>
      {frames.map((f, i) => {
        if (f.floating) {
          return (
            <FloatingFrame key={i} basePosition={f.pos} rotation={f.rot} floatSeed={i}>
              <LazyFrame {...f} />
            </FloatingFrame>
          );
        }
        return (
          <group key={i} position={f.pos} rotation={f.rot}>
            <LazyFrame {...f} />
          </group>
        );
      })}
    </group>
  );
}
