import * as THREE from 'three';

export default function ControlsWrapper() {
  const { useRef, useState, useEffect } = require('react');
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const move = useRef({ forward: false, backward: false, left: false, right: false });
  const controlsRef = useRef();
  const normalSpeed = 6.5;
  const fastSpeed = 13;
  const speed = useRef(normalSpeed);
  const [isLocked, setIsLocked] = useState(false);
  const jumpVelocity = 6.5; // Velocidad inicial del salto
  const gravity = 18; // Gravedad (ajustable)
  const verticalVelocity = useRef(0);
  const isJumping = useRef(false);
  const shiftPressed = useRef(false);
  const crouchHeight = 0.7; // Altura al agacharse
  const standHeight = 1.2; // Altura normal
  const isCrouching = useRef(false);
  const crouchTransition = useRef(0); // 0: de pie, 1: agachado
  const crouchSpeed = 6; // velocidad de transición
  const crouchStartY = useRef(1.2); // Altura original antes de agacharse
  const crouchTargetY = useRef(0.7); // Altura objetivo al agacharse
  const crouchFromY = useRef(1.2); // Altura desde la que inicia la transición
  const crouchToY = useRef(0.7); // Altura a la que va la transición
  const crouchAnimating = useRef(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.code === 'ControlLeft' || e.code === 'ControlRight') && !isCrouching.current) {
        isCrouching.current = true;
        crouchFromY.current = crouchStartY.current;
        crouchToY.current = crouchTargetY.current;
        crouchAnimating.current = true;
      }
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        shiftPressed.current = true;
        speed.current = fastSpeed;
      }
      switch (e.code) {
        case 'KeyW': move.current.forward = true; break;
        case 'KeyS': move.current.backward = true; break;
        case 'KeyA': move.current.left = true; break;
        case 'KeyD': move.current.right = true; break;
        case 'Space':
          if (!isJumping.current) {
            verticalVelocity.current = jumpVelocity;
            isJumping.current = true;
          }
          break;
      }
    };
    const onKeyUp = (e) => {
      if ((e.code === 'ControlLeft' || e.code === 'ControlRight') && isCrouching.current) {
        isCrouching.current = false;
        crouchFromY.current = crouchTargetY.current;
        crouchToY.current = crouchStartY.current;
        crouchAnimating.current = true;
      }
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        shiftPressed.current = false;
        speed.current = normalSpeed;
      }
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

  // Áreas de piso alineadas con los meshes de Room.js
  // Offset solo en los lados con paredes
  const offset = 0.2;
  const floorAreas = [
    // Habitación principal: offset en X y en Z- (paredes), pero no en Z+ (conexión al pasillo)
    { minX: -6 + offset, maxX: 6 - offset, minZ: -4 + offset, maxZ: 4 },
    // Pasillo
    { minX: -1, maxX: 1, minZ: 4, maxZ: 9 },
    // Habitación 2: offset en X y en Z+ (paredes), pero no en Z- (conexión al pasillo)
    { minX: -6 + offset, maxX: 6 - offset, minZ: 8, maxZ: 16 - offset },
    // Pasillo2
    { minX: -1, maxX: 1, minZ: 14, maxZ: 24.5 },
    // PasilloLateral
    { minX: -6 + offset, maxX: 120 - offset, minZ: 11, maxZ: 14.9 - offset },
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

    // Animación de agacharse/pararse con transición
    if (crouchAnimating.current) {
      crouchTransition.current += crouchSpeed * delta;
      if (crouchTransition.current > 1) crouchTransition.current = 1;
      camera.position.y = THREE.MathUtils.lerp(crouchFromY.current, crouchToY.current, crouchTransition.current);
      if (crouchTransition.current === 1) {
        crouchAnimating.current = false;
        crouchStartY.current = camera.position.y;
        crouchTransition.current = 0;
      }
    }

    direction.current.set(0, 0, 0);
    if (move.current.forward) direction.current.z -= 1;
    if (move.current.backward) direction.current.z += 1;
    if (move.current.left) direction.current.x -= 1;
    if (move.current.right) direction.current.x += 1;
    direction.current.normalize();
    if (direction.current.length() > 0) {
      velocity.current.copy(direction.current).applyQuaternion(camera.quaternion).multiplyScalar(speed.current * delta);
      velocity.current.y = 0;
    } else {
      velocity.current.set(0, 0, 0);
    }

    // Salto y gravedad
    camera.position.y += verticalVelocity.current * delta;
    verticalVelocity.current -= gravity * delta;

    // Movimiento horizontal
    const nextPos = camera.position.clone().add(velocity.current);
    nextPos.y = camera.position.y; // Mantener la altura actual para la colisión
    if (isOnFloor(nextPos)) {
      camera.position.x = nextPos.x;
      camera.position.z = nextPos.z;
    }

    // Comprobar si está en el suelo
    if (camera.position.y <= 1.2) {
      camera.position.y = 1.2;
      verticalVelocity.current = 0;
      isJumping.current = false;
    }

    // Agacharse
    if (isCrouching.current) {
      camera.position.y = crouchHeight;
    } else if (camera.position.y < standHeight) {
      camera.position.y += 5 * delta;
      if (camera.position.y > standHeight) camera.position.y = standHeight;
    }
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
