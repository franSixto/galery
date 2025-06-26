import { useTexture, useGLTF } from '@react-three/drei';
import React from 'react';
import * as THREE from 'three';
import {
  CyberpunkPlatform,
  Curtain,
  Cave,
  Plant,
  PortalVideo,
  Board,
  InstructionsSign,
  Goat,
  Señaletica,
  RoofSide,
  Arch,
  GalleryCylinder,
  SponsorshipBillboard
} from './components';

export default function Room() {
  // Piso de madera
  const woodAO = useTexture('Wood_Floor_009_ambientOcclusion.webp');
  const woodBase = useTexture('Wood_Floor_009_basecolor.webp');
  const woodHeight = useTexture('Wood_Floor_009_height.webp');
  const woodNormal = useTexture('Wood_Floor_009_normal.webp');
  const woodRough = useTexture('Wood_Floor_009_roughness.webp');
  [woodAO, woodBase, woodHeight, woodNormal, woodRough].forEach(tex => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 3);
    tex.offset.set(0, 0);
    tex.center.set(0, 0);
  });

  // Mármol para el piso de pasillos y room2
  const floorAO = useTexture('White_Marble_006_ambientOcclusion.png');
  const floorBase = useTexture('White_Marble_006_basecolor.png');
  const floorHeight = useTexture('White_Marble_006_height.png');
  const floorNormal = useTexture('White_Marble_006_normal.png');
  const floorRough = useTexture('White_Marble_006_roughness.png');
  [floorAO, floorBase, floorHeight, floorNormal, floorRough].forEach(tex => {
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(1, 1);
    tex.offset.set(0, 0);
    tex.center.set(0, 0);
  });

  // Paredes de concreto
  const wallAO = useTexture('Concrete_019_AmbientOcclusion.jpg');
  const wallBase = useTexture('Concrete_019_BaseColor.jpg');
  const wallHeight = useTexture('Concrete_019_Height.png');
  const wallNormal = useTexture('Concrete_019_Normal.jpg');
  const wallRough = useTexture('Concrete_019_Roughness.jpg');
  [wallAO, wallBase, wallHeight, wallNormal, wallRough].forEach(tex => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 1);
  });

  return (
    <group>

      {/* Cueva con luz azul dedicada */}
      <group>
        <pointLight position={[0, 0.5, 23.8]} intensity={20} color="white" distance={3} />
        <pointLight position={[0, 2, 18]} intensity={5} color="blue" distance={3} />
        <pointLight position={[0, 0.5, 18]} intensity={5} color="red" distance={3} />
        <Cave position={[0, 1, 26.8]} scale={[5, 5, 5]} />
        {/* Portal de video frente a la cueva */}
        <PortalVideo position={[0, 1, 17]} scale={[7, 7, 1]} />
        <PortalVideo position={[0, 1, 16.5]} scale={[7, 7, 1]} />
      </group>
      {/* Cortinas */}
      <Curtain position={[5, 1, 16.1]} scale={[1.2, 1.5, 2]} rotation={[0, Math.PI / 2, 0]} />
      <Curtain position={[3.5, 1, 16.1]} scale={[1.2, 1.5, 3]} rotation={[0, Math.PI / 2, 0]} />
      <Curtain position={[1.9, 1, 16.1]} scale={[1.2, 1.5, 2]} rotation={[0, Math.PI / 2, 0]} />
      <Curtain position={[-2.1, 1, 16.1]} scale={[1.4, 1.5, 1.9]} rotation={[0, Math.PI / 2, 0]} />
      <Curtain position={[-3.5, 1, 16.1]} scale={[2, 1.5, 3]} rotation={[0, Math.PI / 2, 0]} />
      <Curtain position={[-5, 1, 16.1]} scale={[1.4, 1.5, 1.9]} rotation={[0, Math.PI / 2, 0]} />
      {/* Pared fondo cuadro marmol */}
      <mesh receiveShadow position={[0.3, 0.5, 25.2]} rotation={[4.9, 0, 0]}>
        <boxGeometry args={[7, 0.2, 7]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={1}
        />
      </mesh>
      {/* Plataforma ciberpunk debajo del piso principal */}
      <CyberpunkPlatform position={[0, -1.9, 0]} scale={[3, 3, 3]} />
      {/* Plataforma ciberpunk duplicada debajo de la segunda sala */}
      <CyberpunkPlatform position={[0, -1.9, 13]} scale={[3, 3, 3]} />
      <CyberpunkPlatform position={[0, -1.9, 26]} scale={[3, 3, 3]} rotation={[0,Math.PI / 2,0]} />
      <CyberpunkPlatform position={[0, -1.9, 33]} scale={[3, 3, 3]} rotation={[0,0,0]} />
      {/* Plataforma ciberpunk duplicada espacio exterior */}
      <CyberpunkPlatform position={[56, -1.9, 13]} scale={[3, 3, 3]} rotation={[0, -Math.PI / 2,0]}/>
      {/* Piso principal de madera */}
      <mesh receiveShadow position={[0, -1.1, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[12, 0.2, 8]} />
        <meshStandardMaterial
          map={woodBase}
          aoMap={woodAO}
          displacementMap={woodHeight}
          displacementScale={0}
          normalMap={woodNormal}
          roughnessMap={woodRough}
          roughness={0.2}
        />
      </mesh>
      {/* Zócalo Fondo */}
      <mesh position={[0, -0.95, -4]} rotation={[0, 0, 0]}>
        <boxGeometry args={[12.6, 0.4, 0.4]} />
        <meshStandardMaterial color="gray" />
      </mesh>
      {/* Fondo */}
      <mesh receiveShadow position={[0, 0.8, -4]} rotation={[0, 0, 0]}>
        <boxGeometry args={[12, 4, 0.2]} />
        <meshStandardMaterial
          map={wallBase}
          aoMap={wallAO}
          displacementMap={wallHeight}
          displacementScale={0}
          normalMap={wallNormal}
          roughnessMap={wallRough}
          roughness={0.1}
          transparent={true}
          opacity={0.95}
          metalness={1}
          envMapIntensity={0.1}
        />
      </mesh>
      {/* Zócalo Izquierda */}
      <mesh receiveShadow position={[6.1, -0.95, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.4, 0.4, 8.2]} />
        <meshStandardMaterial color="gray" />
      </mesh>
      {/* Pared Izquierda */}
      <mesh receiveShadow position={[-6.1, 0.8, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4, 0.2]} />
        <meshStandardMaterial
          map={wallBase}
          aoMap={wallAO}
          displacementMap={wallHeight}
          normalMap={wallNormal}
          displacementScale={0}
          roughnessMap={wallRough}
          roughness={0.1}
          transparent={true}
          opacity={0.95}
          metalness={1}
          envMapIntensity={0.7}
        />
      </mesh>
      {/* Zócalo Derecha */}
      <mesh receiveShadow position={[-6.1, -0.95, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.4, 0.4, 8.2]} />
        <meshStandardMaterial color="gray" />
      </mesh>
      {/* Pared Derecha */}
      <mesh receiveShadow position={[6.1, 0.8, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4, 0.2]} />
        <meshStandardMaterial
          map={wallBase}
          aoMap={wallAO}
          displacementMap={wallHeight}
          normalMap={wallNormal}
          displacementScale={0}
          roughnessMap={wallRough}
          roughness={0.1}
          transparent={true}
          opacity={0.99}
          metalness={1}
          envMapIntensity={0.7}
        />
      </mesh>
      {/* Pasillo placas */}
      <mesh receiveShadow position={[0, 4.6, 21]} rotation={[0, 0, 0]}>
        <boxGeometry args={[12, 2, 10]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={1}
          metalness={0}
        />
      </mesh>

      <mesh receiveShadow position={[-5.9, -6, 6.5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1, 10, 2]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <mesh receiveShadow position={[5.9, -6, 6.5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1, 10, 2]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <mesh receiveShadow position={[0, -1.1, 6.5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[3, 0.2, 1]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={1}
        />
      </mesh>
      <mesh receiveShadow position={[0, -1.1, 5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[3, 0.2, 1]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={1}
        />
      </mesh>
      <mesh receiveShadow position={[0, -1.1, 8]} rotation={[0, 0, 0]}>
        <boxGeometry args={[3, 0.2, 1]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={1}
        />
      </mesh>

      {/* Room 2 */}
      <mesh receiveShadow position={[0, -1.1, 13]} rotation={[0, 0, 0]}>
        <boxGeometry args={[12, 0.2, 8]} />
        <meshStandardMaterial
          map={woodBase}
          aoMap={woodAO}
          displacementMap={woodHeight}
          displacementScale={0}
          normalMap={woodNormal}
          roughnessMap={woodRough}
          roughness={1}
        />
      </mesh>

      {/* Board grande y visible en la habitación principal */}
      <Board position={[1, -0.1, 18]} scale={[6, 6, 6]} rotation={[0, Math.PI / 1.3, 0]} />

      {/* Plantas decorativas */}

      <Plant model={2} position={[-4, -1, -3]} scale={[1.5, 1.5, 1.5]} rotation={[0, Math.PI / 4, 0]} />
      <Plant model={3} position={[5, -1, 12]} scale={[1.4, 1.4, 1.4]} rotation={[0, -Math.PI / 6, 0]} />
      <Plant model={4} position={[-5.95, 0.2, 7]} scale={[0.8, 0.8, 0.8]} rotation={[0, Math.PI / 1, 0]} />
      <Plant model={4} position={[5.95, 0.2, 6]} scale={[0.8, 0.8, 0.8]} rotation={[0, 0, 0]} />
      {/* Cartel de instrucciones */}
      <InstructionsSign position={[.9, .0, 18.139]} scale={[0.4, .47, 1]} rotation={[-.27, -Math.PI / 5.3, -.17]} />
      {/* Plantas adicionales */}
      <Plant model={2} position={[5, -1, 3.4]} scale={[1, 1, 1]} rotation={[0, Math.PI / 2, 0]} />
      <Plant model={3} position={[-5.5, -1, 3.4]} scale={[1.2, 1.2, 1.2]} rotation={[0, Math.PI / 3, 0]} />
      <Goat position={[2, 12.5, 0]} scale={[6.5, 6.5, 6.5]} rotation={[0, Math.PI / 7, 0]} />
      {/* Señaletica habitación 1 */}
      <Señaletica
        señales={[
          { numero: 'A', titulo: 'THE GOAT ROOM', subtitulo: 'Salón de la cabra', position: [-5.1, 1, -3.8], scale: [1,1,1] },
          // { numero: '!', titulo: 'INSTRUCTIONS', subtitulo: 'Instrucciones', position: [-6, 4.4, 14.5], rotation: [0, Math.PI / 2, 0], scale: [2,2,2] },
          // Temporalmente oculto - QR CODE
          // { numero: '<', titulo: 'QR CODE', subtitulo: ' QR Código', position: [-5.8, 1.47, 8.9], rotation: [0, Math.PI / 2, 0], scale: [0.5,0.5,0.5] },
          // Temporalmente oculto - NAME AND PRICE
          // { numero: '<', titulo: 'NAME AND PRICE', subtitulo: 'Nombre y precio', position: [-5.8, -0.7, 14.5], rotation: [0, Math.PI / 2, 0], scale: [0.5,0.5,0.5] },
          { numero: 'B', titulo: 'IMPOSSIBLE HALL', subtitulo: 'Pasillo re loco', position: [5.9, 2.8, 12], rotation: [0, -Math.PI / 2, 0], scale: [1,1,1] },
          { numero: 'C', titulo: 'OUTER SPACE', subtitulo: 'El espacio exterior', position: [56, 2.8, 12], rotation: [0, -Math.PI / 2, 0], scale: [1,1,1] },
          { numero: '<   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   <   ', titulo: 'AMAZING STUFF', subtitulo: 'Cosas increíbles', position: [11, 1, 9], rotation: [0, -Math.PI / 1, 0], scale: [1,1,1] },
          { numero: 'HEY!', titulo: 'THANKS FOR YOUR VISIT', subtitulo: 'Gracias por tu visita', position: [1, 4.6, 15.9], rotation: [0, Math.PI, 0], scale: [1,1,1] },
        ]}
      />
      
      {/* Cartel de sponsorship principal - esquina derecha */}
      <SponsorshipBillboard 
        position={[145, 25, 13]} 
        rotation={[0, -Math.PI / 2, 0]} 
        scale={[3.5, 3.5, 3.5]} 
      />

      
      {/* Cartel de sponsorship - fondo lejano */}
      <SponsorshipBillboard 
        position={[-20, 40, 0]} 
        rotation={[1, Math.PI / 3,  -1]} 
        scale={[3, 3, 3]} 
      />

     
      {/* Techo sobre la habitación 1 */}
      <RoofSide position={[0, 3.4, 17]} scale={[1, 1, 6]} rotation={[0, Math.PI / 2, 0]} />
      {/* Arch principal */}
      <Arch position={[7.4, -2, 13]} scale={[2, 2, 2]} rotation={[0, Math.PI / 2, 0]} />
      {/* Cilindro galería separado */}
      <GalleryCylinder
        position={[12.5, 1.2, 13]}
        scale={[1.8, 1.8, 1.8]}
        rotation={[0, Math.PI / 2, 0]}
        images={['/1.webp', '/2.webp', '/3.webp']} // elige las obras
        direction={1} // sentido normal
      />

      <GalleryCylinder
        position={[23.3, 1.2, 13]}
        scale={[1.8, 1.8, 1.8]}
        rotation={[0, Math.PI / 2, 0]}
        images={['/4.webp', '/5.webp', '/6.webp']} // otras obras
        direction={-1} // sentido inverso
      />

      <GalleryCylinder
        position={[34.1, 1.2, 13]}
        scale={[1.8, 1.8, 1.8]}
        rotation={[0, Math.PI / 2, 0]}
        images={['/7.webp', '/8.webp', '/9.webp']} // otras obras
        direction={1} // sentido inverso
      />

      <GalleryCylinder
        position={[44.9, 1.2, 13]}
        scale={[1.8, 1.8, 1.8]}
        rotation={[0, Math.PI / 2, 0]}
        images={['/10.webp', '/11.webp', '/1.webp']} // otras obras
        direction={-1} // sentido inverso
      />
      <PortalVideo position={[45, 1.3, 13.2]} scale={[9, 9, 1]} rotation={[0, Math.PI / 2, 0]}/>
      {/* Arandela negra parada - Torus */}
      <mesh position={[46, 1.2, 13]} rotation={[ Math.PI / 2,  Math.PI / 2, Math.PI / 2]}>
        <torusGeometry args={[5, 1, 16, 100]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[49, 1.2, 13]} rotation={[ Math.PI / 2,  Math.PI / 2, Math.PI / 2]}>
        <torusGeometry args={[4.5, 0.5, 16, 100]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[50.2, 1.2, 13]} rotation={[ Math.PI / 2,  Math.PI / 2, Math.PI / 2]}>
        <torusGeometry args={[4.25, 0.5, 16, 100]} />
        <meshStandardMaterial color="white" />
      </mesh>
        
      <mesh position={[100, -1.7, 13]} rotation={[0, 0, 0]}>
        <boxGeometry args={[80, 0.2, 4]} />
        <meshStandardMaterial
          color="red"
          transparent={true}
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

useGLTF.preload('/curtain.glb');
useGLTF.preload('/cave.glb');
useGLTF.preload('/cyberpunk-platform.glb');
useGLTF.preload('/plant-2.glb');
useGLTF.preload('/plant-3.glb');
useGLTF.preload('/board.glb');
useGLTF.preload('/goat.glb');
useGLTF.preload('/roof-side.glb');
useGLTF.preload('/arch.glb');

