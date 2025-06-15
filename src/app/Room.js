import { useTexture, useGLTF, Text } from '@react-three/drei';
import React from 'react';
import * as THREE from 'three';

function CyberpunkPlatform({ position = [0, -1.9, 0], scale = [3, 3, 3] }) {
  const { scene } = useGLTF('/cyberpunk-platform.glb');
  // Clonar el objeto para permitir múltiples instancias independientes
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} />;
}

function Curtain({ position = [0, -1.9, 0], scale = [3, 3, 3], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/curtain.glb');
  // Clonar el objeto para permitir múltiples instancias independientes
  const cloned = React.useMemo(() => scene.clone(true), [scene]);

  // Recorre todos los materiales y los pinta de rojo
  React.useEffect(() => {
    cloned.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.color = new THREE.Color('red');
        child.material.needsUpdate = true;
      }
    });
  }, [cloned]);

  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}

function Cave({ position = [0, -1.9, 0], scale = [3, 3, 3] }) {
  const { scene } = useGLTF('/cave.glb');
  // Clonar el objeto para permitir múltiples instancias independientes
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} />;
}

function Cloud({ position = [0, 5, 0], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/cumulus-clouds.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}

function Plant({ model = 1, position = [0, 0, 0], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF(`/plant-${model}.glb`);
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}

function PortalVideo({ position = [0, 0.8, 22.7], scale = [2, 2.5, 1], rotation = [0, 0, 0], url = '/fxac.mp4' }) {
  const videoRef = React.useRef();
  const [video] = React.useState(() => {
    const vid = document.createElement('video');
    vid.src = url;
    vid.crossOrigin = 'Anonymous';
    vid.loop = true;
    vid.muted = true;
    vid.playsInline = true;
    vid.autoplay = true;
    vid.style.display = 'none';
    return vid;
  });
  React.useEffect(() => {
    video.play();
  }, [video]);
  const texture = React.useMemo(() => new THREE.VideoTexture(video), [video]);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.format = THREE.RGBAFormat;
  return (
    <mesh position={position} scale={scale} rotation={rotation}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent opacity={0.85} side={THREE.DoubleSide} />
    </mesh>
  );
}

function Board({ position = [-6, 1.5, 4], scale = [6, 3, 1], rotation = [0, Math.PI / 8, 0] }) {
  const { scene } = useGLTF('/board.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}

function InstructionsSign({ position = [0, 2, 17.5], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  // Ruta relativa a public/
  const fontUrl = '/Pixelify_Sans/PixelifySans-VariableFont_wght.ttf';
  return (
    <group position={position} scale={scale} rotation={rotation}>
      {/* Plano de fondo */}
      <mesh>
        <planeGeometry args={[2.2, 2.2]} />
        <meshStandardMaterial color="#222" opacity={0} transparent />
      </mesh>
      {/* Texto de instrucciones */}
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

function Vines({ position = [0, 2.5, 0], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/vines.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}

function Goat({ position = [0, 0, 0], scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/goat.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}

function Señaletica({ señales = [] }) {
  const fontUrl = '/Pixelify_Sans/PixelifySans-VariableFont_wght.ttf';
  return (
    <group>
      {señales.map((s, i) => (
        <group key={i} position={s.position} rotation={s.rotation}>
          {/* Número grande */}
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
          {/* Título */}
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
          {/* Subtítulo */}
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

function RoofSide({ position = [0, 5, 0], scale = [10, 1, 10], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF('/roof-side.glb');
  const cloned = React.useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={rotation} />;
}

export default function Room() {
  // Piso de madera
  const woodAO = useTexture('Wood_Floor_009_ambientOcclusion.png');
  const woodBase = useTexture('Wood_Floor_009_basecolor.png');
  const woodHeight = useTexture('Wood_Floor_009_height.png');
  const woodNormal = useTexture('Wood_Floor_009_normal.png');
  const woodRough = useTexture('Wood_Floor_009_roughness.png');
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
      {/* Nubes repartidas */}
      <Cloud position={[10, -10, 0]} scale={[8, 8, 8]} />
      <Cloud position={[18, -2, 15]} scale={[4.5, 4.5, 4.5]} rotation={[0, Math.PI / 8, 0]} />
      <Cloud position={[-10, 8, 10]} scale={[2.5, 2.5, 2.5]} rotation={[0, -Math.PI / 6, 0]} />
      <Cloud position={[10, -5.5, 15]} scale={[6.2, 5.2, 4.2]} rotation={[0, Math.PI / 4, 0]} />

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
        // receiveShadow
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
        <boxGeometry args={[12,2, 10]} />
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
        <boxGeometry args={[1,10, 2]} />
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
      <Plant model={1} position={[-5.5, -1, 0]} scale={[0.2, 0.2, 0.2]} />
      <Plant model={2} position={[-4, -1, -3]} scale={[1.5, 1.5, 1.5]} rotation={[0, Math.PI / 4, 0]} />
      <Plant model={3} position={[5, -1, 12]} scale={[1.4, 1.4, 1.4]} rotation={[0, -Math.PI / 6, 0]} />
      <Plant model={4} position={[-5.95, 0.2, 7]} scale={[0.8, 0.8, 0.8]} rotation={[0, Math.PI / 1, 0]} />
      {/* Cartel de instrucciones */}
      <InstructionsSign position={[.9, .0, 18.139]} scale={[0.4, .47, 1]} rotation={[-.27, -Math.PI / 5.3, -.17]}/>
      {/* Plantas adicionales */}
      <Plant model={2} position={[5, -1, 3.4]} scale={[1, 1, 1]} rotation={[0, Math.PI / 2, 0]} />
      <Plant model={3} position={[-5.5, -1, 3.4]} scale={[1.2, 1.2, 1.2]} rotation={[0, Math.PI / 3, 0]} />
      <Plant model={1} position={[3.9, -1, -3.4]} scale={[0.3, 0.3, 0.3]} rotation={[0, -Math.PI / 4, 0]} />
      {/* Plantas colgantes (vines) */}
      <Vines position={[-4.2, 2, 5]} scale={[1.2, 1.2, 1.2]} rotation={[0, 0, 0]} />
      <Vines position={[-3.1, 2.2, 5]} scale={[1, 1, 1]} rotation={[0, 0, 0]} />
      {/* Cabra gigante sobre el techo de la habitación 1 */}
      <Goat position={[1.5, 8, 0]} scale={[3.5, 3.5, 3.5]} rotation={[0, Math.PI / 7, 0]} />
      {/* Señaletica habitación 1 */}
      <Señaletica
        señales={[
          { numero: 'A', titulo: 'THE GOAT ROOM', subtitulo: 'Salón de la cabra', position: [-5.1, 1, -3.8] },
          { numero: 'B', titulo: 'IMPOSSIBLE HALL', subtitulo: 'PASILLO IMPOSIBLE', position: [5.9, 2.2, 12], rotation: [0, -Math.PI / 2, 0] },
          { numero: 'HEY!', titulo: 'THANKS FOR YOUR VISIT', subtitulo: 'Gracias por tu visita', position: [1, 4.5, 15.9], rotation: [0, Math.PI, 0] },
          { numero: '4', titulo: 'Recepción', subtitulo: 'Reception', position: [3, 2.2, 2] },
        ]}
      />
      {/* Techo sobre la habitación 1 */}
      <RoofSide position={[0, 3.4, 17]} scale={[1, 1, 6]} rotation={[0, Math.PI/2 , 0]} />
    </group>
  );
}

useGLTF.preload('/curtain.glb');
useGLTF.preload('/cave.glb');
useGLTF.preload('/cyberpunk-platform.glb');
useGLTF.preload('/cumulus-clouds.glb');
useGLTF.preload('/plant-1.glb');
useGLTF.preload('/plant-2.glb');
useGLTF.preload('/plant-3.glb');
useGLTF.preload('/plant-4.glb');
useGLTF.preload('/board.glb');
useGLTF.preload('/vines.glb');
useGLTF.preload('/goat.glb');
useGLTF.preload('/roof-side.glb');
