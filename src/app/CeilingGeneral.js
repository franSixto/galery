import { useTexture } from '@react-three/drei';

export default function CeilingGeneral() {
  const ceilingAO = useTexture('Concrete_019_AmbientOcclusion.jpg');
  const ceilingBase = useTexture('Concrete_019_BaseColor.jpg');
  const ceilingHeight = useTexture('Concrete_019_Height.png');
  const ceilingNormal = useTexture('Concrete_019_Normal.jpg');
  const ceilingRough = useTexture('Concrete_019_Roughness.jpg');
  [ceilingAO, ceilingBase, ceilingHeight, ceilingNormal, ceilingRough].forEach(tex => {
    tex.wrapS = tex.wrapT = 1000;
    tex.repeat.set(5, 5);
    tex.offset.set(0, 0);
    tex.center.set(0, 0);
  });
  return (
    <group>
      <mesh position={[0, 2.9, 0]}>
        <boxGeometry args={[14, 0.2, 10,]} />
        <meshStandardMaterial
          map={ceilingBase}
          aoMap={ceilingAO}
          displacementMap={ceilingHeight}
          displacementScale={0}
          normalMap={ceilingNormal}
          roughnessMap={ceilingRough}
          roughness={1}
        />
      </mesh>
      <mesh position={[0, 3.2, 0]}>
        <boxGeometry args={[14, 0.2, 10,]} />
        <meshStandardMaterial
          map={ceilingBase}
          aoMap={ceilingAO}
          displacementMap={ceilingHeight}
          displacementScale={0}
          normalMap={ceilingNormal}
          roughnessMap={ceilingRough}
          roughness={1}
        />
      </mesh>
      <mesh position={[0, 3.5, 0]}>
        <boxGeometry args={[14, 0.2, 10,]} />
        <meshStandardMaterial
          map={ceilingBase}
          aoMap={ceilingAO}
          displacementMap={ceilingHeight}
          displacementScale={0}
          normalMap={ceilingNormal}
          roughnessMap={ceilingRough}
          roughness={1}
        />
      </mesh>
    </group>
  );
}
