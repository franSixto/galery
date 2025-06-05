"use client";

import React, { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber';
import { PointerLockControls, useTexture, Text, useGLTF } from '@react-three/drei';
import { createApi } from 'unsplash-js';
import * as THREE from 'three';


function Room() {
  // Usar una textura de madera de Unsplash para el piso
  const floorTexture = useTexture('floor.jpg');

  return (
    <group>
      {/* Piso */}
      <mesh receiveShadow position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial map={floorTexture} color="#c2b280" />
      </mesh>
      {/* Techo */}
      <mesh receiveShadow position={[0, 2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      {/* Paredes */}
      {/* Fondo */}
      <mesh receiveShadow position={[0, 0.75, -4]}>
        <planeGeometry args={[12, 3.5]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      {/* Texto en la pared trasera con volumen */}
      <Text
        position={[0, 1.2, 3.9]}
        rotation={[0, 3.1, 0]}
        fontSize={0.7}
        color="#222"
        anchorX="center"
        anchorY="middle"
        maxWidth={10}
        bevelEnabled={true}
        bevelSize={1}
        bevelThickness={1}
        depthOffset={0.4}
        extrude={1}
      >
        Valentin Vidal
      </Text>
      {/* Frente */}
      <mesh receiveShadow position={[0, 0.75, 4]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[12, 3.5]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      {/* Izquierda */}
      <mesh receiveShadow position={[-6, 0.75, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 3.5]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      {/* Derecha */}
      <mesh receiveShadow position={[6, 0.75, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8, 3.5]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
    </group>
  );
}

function Frame({ url }) {
  // Si la url es relativa, prepende el path /public
  const isRelative = url && !url.startsWith('http');
  const texture = useTexture(isRelative ? `/` + url.replace(/^\//, '') : url);
  return (
    <mesh position={[0, 0, 0.05]}>
      <planeGeometry args={[1.4, 1.4]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}

function Frames() {
  // Estado para imágenes de Unsplash
  const [images, setImages] = useState([
    '/1.jpeg', '/vidal.jpg', '/2.jpeg', '/3.jpeg', '/4.jpeg',
    '/5.jpeg', '/6.jpeg', '/7.jpeg', '/8.jpeg', '/9.jpeg',
  ]);

  useEffect(() => {
    const unsplash = createApi({
      accessKey: process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY || '',
    });
    unsplash.search.getPhotos({ query: 'art', perPage: 10 }).then(result => {
      if (result.response && result.response.results) {
        setImages(result.response.results.map(img => img.urls.small));
      }
    });
  }, []);

  // Posiciones de los cuadros en las paredes
  const frames = [
    // Fondo
    { pos: [-4, 1.2, -3.95], rot: [0, 0, 0] },
    { pos: [0, 1.2, -3.95], rot: [0, 0, 0] },
    { pos: [4, 1.2, -3.95], rot: [0, 0, 0] },
    // Izquierda
    { pos: [-5.95, 1.2, -2], rot: [0, Math.PI / 2, 0] },
    { pos: [-5.95, 1.2, 2], rot: [0, Math.PI / 2, 0] },
    // Derecha
    { pos: [5.95, 1.2, -2], rot: [0, -Math.PI / 2, 0] },
    { pos: [5.95, 1.2, 2], rot: [0, -Math.PI / 2, 0] },
    // Frente
    // { pos: [-4, 1.2, 3.95], rot: [0, Math.PI, 0] },
    // { pos: [0, 1.2, 3.95], rot: [0, Math.PI, 0] },
    // { pos: [4, 1.2, 3.95], rot: [0, Math.PI, 0] },
  ];
  return (
    <group>
      {frames.map((f, i) => (
        <group key={i} position={f.pos} rotation={f.rot}>
          {/* Luz focal individual delante de cada cuadro */}
          <spotLight
            position={[0, 0, 1.2]} // Delante del cuadro
            angle={0.35}
            penumbra={0.6}
            intensity={1.3}
            distance={3.5}
            castShadow
            color="#fffbe6"
            target-position={[0, 0, 0.05]}
          />
          {/* Marco */}
          <mesh castShadow>
            <boxGeometry args={[1.6, 1.6, 0.08]} />
            <meshStandardMaterial color="#222" />
          </mesh>
          {/* Imagen */}
          <Frame url={images[i % images.length]} />
        </group>
      ))}
    </group>
  );
}

function ControlsWrapper() {
  const [isLocked, setIsLocked] = useState(false);
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const move = useRef({ forward: false, backward: false, left: false, right: false });
  const controlsRef = useRef();
  const speed = 2.5; // units per second

  // Keyboard events
  useEffect(() => {
    const onKeyDown = (e) => {
      switch (e.code) {
        case 'KeyW': move.current.forward = true; break;
        case 'KeyS': move.current.backward = true; break;
        case 'KeyA': move.current.left = true; break;
        case 'KeyD': move.current.right = true; break;
      }
    };
    const onKeyUp = (e) => {
      switch (e.code) {
        case 'KeyW': move.current.forward = false; break;
        case 'KeyS': move.current.backward = false; break;
        case 'KeyA': move.current.left = false; break;
        case 'KeyD': move.current.right = false; break;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Movement loop
  useFrame((state, delta) => {
    if (!isLocked) return;
    const camera = state.camera;
    direction.current.set(0, 0, 0);
    if (move.current.forward) direction.current.z -= 1;
    if (move.current.backward) direction.current.z += 1;
    if (move.current.left) direction.current.x -= 1;
    if (move.current.right) direction.current.x += 1;
    direction.current.normalize();
    if (direction.current.length() > 0) {
      velocity.current.copy(direction.current).applyQuaternion(camera.quaternion).multiplyScalar(speed * delta);
      velocity.current.y = 0;
      // Calcular nueva posición
      const nextPos = camera.position.clone().add(velocity.current);
      // Límites de la sala (ajustar si cambias dimensiones)
      const minX = -5.8, maxX = 5.8, minZ = -3.7, maxZ = 3.7;
      // Comprobar colisiones
      if (nextPos.x > minX && nextPos.x < maxX && nextPos.z > minZ && nextPos.z < maxZ) {
        camera.position.copy(nextPos);
      }
      camera.position.y = 1.2;
    }
    // Si no hay movimiento, igual fijar la altura
    if (camera.position.y !== 1.2) camera.position.y = 1.2;
  });

  return (
    <PointerLockControls
      ref={controlsRef}
      onLock={() => setIsLocked(true)}
      onUnlock={() => setIsLocked(false)}
    />
  );
}

function SkyDome() {
  // Puedes usar una imagen panorámica o cielo azul simple
  // Ejemplo: textura de cielo libre de Unsplash
  const skyTexture = useTexture('3.jpeg');
  return (
    <mesh scale={[-50, 50, 50]} position={[0, 10, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial map={skyTexture} side={THREE.BackSide} />
    </mesh>
  );
}

function FPSHands({ alternate }) {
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
        scene.rotateY(0.05); // Mueve un poco a la derecha
      }
    }
  });
  return <primitive object={scene} />;
}

export default function ThreeGallery() {
  const [handsAlt, setHandsAlt] = React.useState(false);
  const [isPointerLocked, setIsPointerLocked] = React.useState(false);
  const canvasRef = React.useRef();

  // Manejar pointer lock y click derecho global
  useEffect(() => {
    const handlePointerLockChange = () => {
      const locked = document.pointerLockElement !== null;
      setIsPointerLocked(locked);
    };
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    return () => {
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
    };
  }, []);

  useEffect(() => {
    if (!isPointerLocked) return;
    const handleMouseDown = (e) => {
      if (e.button === 2) {
        e.preventDefault();
        setHandsAlt((v) => !v);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isPointerLocked]);

  // Ajustar cámara al frente al crear la escena
  const handleCanvasCreated = React.useCallback((state) => {
    state.camera.rotation.set(0, 0, 0);
    state.camera.lookAt(0, 1.2, -1); // Opcional: mirar al frente a la altura de la cabeza
  }, []);

  return (
    <div ref={canvasRef} style={{ width: '100dvw', height: '100dvh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 0], fov: 60 }}
        onCreated={handleCanvasCreated}
      >
        {/* Cielo inmersivo */}
        <SkyDome />
        {/* Luces */}
        <ambientLight intensity={0.5} position={[0, 2.5, 0]} />
        <pointLight
          position={[0, 2, -2.9]}
          intensity={5}
          color="#ff00ff"
        />
        <pointLight
          position={[-3.8, 2, -2.9]}
          intensity={5}
          color="#00ffff"
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight
          position={[0, 3, 0]}
          intensity={5}
          color="#ffffff"
        />
        <pointLight
          position={[3.8, 2.3, -2.9]}
          intensity={5}
          color="#ff0000"
        />
        <pointLight
          position={[1.8, 2.3, 2.9]}
          intensity={5}
          color="#0000ff"
        />
        <pointLight
          position={[-1.8, 2.3, 2.9]}
          intensity={5}
          color="#ff0000"
        />
        {/* <directionalLight
          position={[0, 4, 2]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        /> */}
        {/* Galería */}
        <Room />
        <Frames />
        {/* Manos FPS pegadas a la cámara */}
        <FPSHands alternate={handsAlt} />
        {/* Controles FPS con pointer lock y WASD */}
        <ControlsWrapper />
      </Canvas>
    </div>
  );
}
