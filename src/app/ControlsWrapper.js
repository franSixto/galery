import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function ControlsWrapper() {
  const { useRef, useState, useEffect } = require('react');
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const move = useRef({ forward: false, backward: false, left: false, right: false });
  const controlsRef = useRef();
  const speed = 6.5;
  const [isLocked, setIsLocked] = useState(false);
  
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
      window.removeEwventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Áreas de piso alineadas con los meshes de Room.js
  const floorAreas = [
    // Habitación principal
    { minX: -6, maxX: 6, minZ: -4, maxZ: 4 },
    // Pasillo
    { minX: -1, maxX: 1, minZ: 4, maxZ: 9 },
    // Habitación 2
    { minX: -6, maxX: 6, minZ: 8, maxZ: 16 },
    // Pasillo2
    { minX: -1, maxX: 1, minZ: 4, maxZ: 20 },
  ];

  function isOnFloor(pos) {
    return floorAreas.some(area =>
      pos.x > area.minX && pos.x < area.maxX &&
      pos.z > area.minZ && pos.z < area.maxZ
    );
  }

  // Movimiento FPS
  require('@react-three/fiber').useFrame((state, delta) => {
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
      const nextPos = camera.position.clone().add(velocity.current);
      if (isOnFloor(nextPos)) {
        camera.position.copy(nextPos);
      }
      camera.position.y = 1.2;
    }
    if (camera.position.y !== 1.2) camera.position.y = 1.2;
  });

  const { PointerLockControls } = require('@react-three/drei');
  return (
    <PointerLockControls
      ref={controlsRef}
      onLock={() => setIsLocked(true)}
      onUnlock={() => setIsLocked(false)}
    />
  );
}
