import * as THREE from 'three';
import MobileControls from './components/MobileControls';

// Detectar si es dispositivo móvil/táctil
const isMobile = () => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

export default function ControlsWrapper({ onMobileHandlers }) {
  const { useRef, useState, useEffect } = require('react');
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const move = useRef({ forward: false, backward: false, left: false, right: false });
  const controlsRef = useRef();
  const normalSpeed = 4.5; // Reducida para ser más natural
  const fastSpeed = 8.5; // Reducida para ser más natural
  const speed = useRef(normalSpeed);
  const [isLocked, setIsLocked] = useState(false);
  
  // Sistema de aceleración suave
  const acceleration = useRef(new THREE.Vector3());
  const targetVelocity = useRef(new THREE.Vector3());
  const maxAcceleration = 15; // Aceleración gradual
  const deceleration = 12; // Desaceleración gradual
  const momentum = useRef(new THREE.Vector3()); // Para inercia
  
  // Estados para controles móviles
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const mobileMovement = useRef({ x: 0, y: 0 });
  const cameraRotation = useRef({ x: 0, y: 0 });
  const isMobileActive = useRef(false);
  const jumpVelocity = 6.5; // Velocidad inicial del salto
  const gravity = 18; // Gravedad (ajustable)
  const verticalVelocity = useRef(0);
  const isJumping = useRef(false);
  const shiftPressed = useRef(false);
  const crouchHeight = 0.7; // Altura al agacharse
  const standHeight = 1.2; // Altura normal
  const isCrouching = useRef(false);
  const crouchTransition = useRef(0); // 0: de pie, 1: agachado
  const crouchSpeed = 8; // velocidad de transición (aumentada para ser más responsiva)
  const crouchStartY = useRef(1.2); // Altura original antes de agacharse
  const crouchTargetY = useRef(0.7); // Altura objetivo al agacharse
  const crouchFromY = useRef(1.2); // Altura desde la que inicia la transición
  const crouchToY = useRef(0.7); // Altura a la que va la transición
  const crouchAnimating = useRef(false);

  // Detectar dispositivo móvil al montar el componente
  useEffect(() => {
    const checkMobile = isMobile();
    setIsMobileDevice(checkMobile);
    
    if (checkMobile) {
      // En móviles, activar automáticamente los controles
      setIsLocked(true);
      isMobileActive.current = true;
      
      // Inicializar rotación de cámara
      cameraRotation.current = { x: 0, y: 0 };
    }
  }, []);

  // Handlers para controles móviles
  const handleMobileMovement = (movement) => {
    mobileMovement.current = movement;
  };

  const handleMobileLook = (look) => {
    // Ajustar sensibilidad con suavizado
    const sensitivity = 0.002; // Reducida para ser más suave
    
    // Aplicar curva de suavizado para movimientos pequeños
    const smoothX = Math.sign(look.x) * Math.pow(Math.abs(look.x), 0.8);
    const smoothY = Math.sign(look.y) * Math.pow(Math.abs(look.y), 0.8);
    
    // Yaw (rotación horizontal): rotación alrededor del eje Y
    cameraRotation.current.x += smoothX * sensitivity;
    
    // Pitch (rotación vertical): rotación alrededor del eje X
    cameraRotation.current.y += smoothY * sensitivity;
    
    // Limitar el pitch para evitar gimbal lock
    const maxPitch = Math.PI / 2 - 0.1; // Pequeño margen para evitar el punto de gimbal lock
    cameraRotation.current.y = Math.max(-maxPitch, Math.min(maxPitch, cameraRotation.current.y));
  };

  const handleMobileSprint = (isRunning) => {
    speed.current = isRunning ? fastSpeed : normalSpeed;
  };

  const handleMobileReset = () => {
    // Resetear rotación de cámara
    cameraRotation.current = { x: 0, y: 0 };
  };

  // Pasar los handlers a través de props cuando sea necesario
  useEffect(() => {
    if (isMobileDevice && onMobileHandlers) {
      onMobileHandlers({
        handleMovement: handleMobileMovement,
        handleLook: handleMobileLook,
        handleSprint: handleMobileSprint,
        handleReset: handleMobileReset,
        isMobileActive: true // Simplificar por ahora
      });
    }
  }, [isMobileDevice, onMobileHandlers]);

  useEffect(() => {
    // Solo configurar controles de teclado en desktop
    if (isMobileDevice) return;
    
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
  }, [isMobileDevice]);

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
    if (!isLocked && !isMobileActive.current) return;
    const camera = state.camera;

    // Aplicar rotación de cámara para móviles usando Euler angles
    if (isMobileDevice && isMobileActive.current) {
      // Crear una rotación Euler con el orden correcto para evitar gimbal lock
      const euler = new THREE.Euler(
        cameraRotation.current.y, // pitch (arriba/abajo)
        cameraRotation.current.x, // yaw (izquierda/derecha)
        0, // roll (no lo usamos)
        'YXZ' // Orden: Yaw, Pitch, Roll
      );
      
      // Aplicar la rotación usando quaternion para evitar problemas de gimbal lock
      camera.quaternion.setFromEuler(euler);
    }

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
    
    // Movimiento para desktop (teclado)
    if (!isMobileDevice) {
      if (move.current.forward) direction.current.z -= 1;
      if (move.current.backward) direction.current.z += 1;
      if (move.current.left) direction.current.x -= 1;
      if (move.current.right) direction.current.x += 1;
    } else {
      // Movimiento para móviles (joystick) - Arriba del joystick = adelante
      direction.current.x = mobileMovement.current.x;
      direction.current.z = mobileMovement.current.y; // Arriba del joystick = hacia adelante (negativo en Z)
    }
    
    // Normalizar dirección
    direction.current.normalize();
    
    // Calcular velocidad objetivo
    if (direction.current.length() > 0) {
      targetVelocity.current.copy(direction.current).applyQuaternion(camera.quaternion).multiplyScalar(speed.current);
      targetVelocity.current.y = 0;
    } else {
      targetVelocity.current.set(0, 0, 0);
    }
    
    // Aplicar aceleración suave (interpolación exponencial)
    const smoothing = direction.current.length() > 0 ? maxAcceleration : deceleration;
    const factor = 1 - Math.exp(-smoothing * delta);
    
    // Interpolar hacia la velocidad objetivo
    velocity.current.lerp(targetVelocity.current, factor);
    
    // Agregar un poco de momentum/inercia cuando se detiene
    if (direction.current.length() === 0) {
      momentum.current.copy(velocity.current).multiplyScalar(0.95); // Inercia gradual
      velocity.current.add(momentum.current.multiplyScalar(delta * 2));
    } else {
      momentum.current.set(0, 0, 0);
    }

    // Salto y gravedad
    camera.position.y += verticalVelocity.current * delta;
    verticalVelocity.current -= gravity * delta;

    // Movimiento horizontal con velocidad suave
    const horizontalMovement = velocity.current.clone().multiplyScalar(delta);
    const nextPos = camera.position.clone().add(horizontalMovement);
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

    // Agacharse con transición suave
    if (isCrouching.current && !crouchAnimating.current) {
      const targetY = crouchHeight;
      const currentY = camera.position.y;
      const diff = targetY - currentY;
      if (Math.abs(diff) > 0.01) {
        camera.position.y += diff * crouchSpeed * delta;
      } else {
        camera.position.y = targetY;
      }
    } else if (!isCrouching.current && !crouchAnimating.current && camera.position.y < standHeight) {
      const targetY = standHeight;
      const currentY = camera.position.y;
      const diff = targetY - currentY;
      camera.position.y += diff * crouchSpeed * delta;
      if (camera.position.y > standHeight) camera.position.y = standHeight;
    }
  });

  const { PointerLockControls } = require('@react-three/drei');
  
  return (
    <>
      {/* Solo PointerLockControls dentro del Canvas */}
      {!isMobileDevice && (
        <PointerLockControls
          ref={controlsRef}
          onLock={() => setIsLocked(true)}
          onUnlock={() => setIsLocked(false)}
        />
      )}
    </>
  );
}
