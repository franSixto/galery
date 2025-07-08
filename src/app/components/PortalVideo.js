import React from 'react';
import * as THREE from 'three';

export default function PortalVideo({ position = [0, 0.8, 22.7], scale = [2, 2.5, 1], rotation = [0, 0, 0], url = '/fxac.mp4' }) {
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
      <circleGeometry args={[0.5, 32]} />
      <meshBasicMaterial map={texture} transparent opacity={0.95} side={THREE.DoubleSide} />
    </mesh>
  );
}
