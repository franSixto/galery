import { useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';

export default function Room() {
  // Piso
  const floorTexture = useTexture('floor.png');
  floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(4, 4);
  floorTexture.offset.set(0, 0);
  floorTexture.center.set(0, 0);

  // Paredes
  const wallAO = useTexture('Concrete_019_AmbientOcclusion.jpg');
  const wallBase = useTexture('Concrete_019_BaseColor.jpg');
  const wallHeight = useTexture('Concrete_019_Height.png');
  const wallNormal = useTexture('Concrete_019_Normal.jpg');
  const wallRough = useTexture('Concrete_019_Roughness.jpg');
  [wallAO, wallBase, wallHeight, wallNormal, wallRough].forEach(tex => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 1);
  });

  // Mármol para el piso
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

  return (
    <group>
      {/* Piso */}
      <mesh receiveShadow position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8, 48, 32]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={0}
        />
      </mesh>
      

      {/* Izquierda */}
      <mesh receiveShadow position={[-6, 0.75, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 3.5, 16, 8]} />
        <meshStandardMaterial
          map={wallBase}
          aoMap={wallAO}
          displacementMap={wallHeight}
          displacementScale={0.15}
          normalMap={wallNormal}
          roughnessMap={wallRough}
          roughness={0.7}
        />
      </mesh>
      {/* Derecha */}
      <mesh receiveShadow position={[6, 0.75, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8, 3.5, 16, 8]} />
        <meshStandardMaterial
          map={wallBase}
          aoMap={wallAO}
          displacementMap={wallHeight}
          displacementScale={0.15}
          normalMap={wallNormal}
          roughnessMap={wallRough}
          roughness={0.7}
        />
      </mesh>
      <mesh receiveShadow position={[0, -1, 6.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2, 5, 12, 3]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={0}
        />
      </mesh>
      {/* Room 2 */}
      <mesh receiveShadow position={[0, -1, 12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8, 48, 32]} />
        <meshStandardMaterial
          map={floorBase}
          aoMap={floorAO}
          displacementMap={floorHeight}
          displacementScale={0.12}
          normalMap={floorNormal}
          roughnessMap={floorRough}
          roughness={0}
        />
      </mesh>
    </group>
  );
}
