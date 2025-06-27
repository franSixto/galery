"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Detectar si es dispositivo móvil/táctil
const isMobile = () => {
    if (typeof window === 'undefined') return false;
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// Detectar orientación landscape directamente
const useIsLandscape = () => {
    const [isLandscape, setIsLandscape] = useState(false);

    useEffect(() => {
        const checkOrientation = () => {
            if (typeof window === 'undefined') return;
            setIsLandscape(window.innerWidth > window.innerHeight);
        };

        checkOrientation();
        window.addEventListener('resize', checkOrientation);
        window.addEventListener('orientationchange', checkOrientation);

        return () => {
            window.removeEventListener('resize', checkOrientation);
            window.removeEventListener('orientationchange', checkOrientation);
        };
    }, []);

    return isLandscape;
};

const MobileControls = ({ onMovement, onLook, onSprint, onReset, isVisible = true }) => {
    const [isMoving, setIsMoving] = useState(false);
    const [movementVector, setMovementVector] = useState({ x: 0, y: 0 });
    const [isLooking, setIsLooking] = useState(false);
    const movementRef = useRef(null);
    const lookRef = useRef(null);
    const [isRunning, setIsRunning] = useState(false);
    const lastTouchPosition = useRef({ x: 0, y: 0 });
    const isLandscape = useIsLandscape();

    // Función para pantalla completa
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.() ||
            document.documentElement.webkitRequestFullscreen?.() ||
            document.documentElement.msRequestFullscreen?.();
        } else {
            document.exitFullscreen?.() ||
            document.webkitExitFullscreen?.() ||
            document.msExitFullscreen?.();
        }
    };

    // Controles de movimiento (joystick izquierdo)
    const handleMovementStart = (e) => {
        e.preventDefault();
        setIsMoving(true);
        const touch = e.touches[0];
        const rect = movementRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = touch.clientX - centerX;
        const deltaY = touch.clientY - centerY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = rect.width / 2;
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        
        const normalizedX = (deltaX / maxDistance) * normalizedDistance;
        const normalizedY = (deltaY / maxDistance) * normalizedDistance;
        
        setMovementVector({ x: normalizedX, y: normalizedY });
        onMovement({ x: normalizedX, y: normalizedY });
    };

    const handleMovementMove = (e) => {
        if (!isMoving) return;
        e.preventDefault();
        const touch = e.touches[0];
        const rect = movementRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = touch.clientX - centerX;
        const deltaY = touch.clientY - centerY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = rect.width / 2;
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        
        const normalizedX = (deltaX / maxDistance) * normalizedDistance;
        const normalizedY = (deltaY / maxDistance) * normalizedDistance;
        
        setMovementVector({ x: normalizedX, y: normalizedY });
        onMovement({ x: normalizedX, y: normalizedY });
    };

    const handleMovementEnd = (e) => {
        e.preventDefault();
        setIsMoving(false);
        setMovementVector({ x: 0, y: 0 });
        onMovement({ x: 0, y: 0 });
    };

    // Controles de cámara (área derecha)
    const handleLookStart = (e) => {
        e.preventDefault();
        setIsLooking(true);
        const touch = e.touches[0];
        lastTouchPosition.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleLookMove = (e) => {
        if (!isLooking) return;
        e.preventDefault();
        const touch = e.touches[0];
        const deltaX = touch.clientX - lastTouchPosition.current.x;
        const deltaY = touch.clientY - lastTouchPosition.current.y;
        
        // Normalizar el movimiento con sensibilidad ajustada (invertir Y para que sea natural)
        const sensitivity = 1; // Sensibilidad base, el control fino se hace en ControlsWrapper
        onLook({ x: deltaX * sensitivity, y: -deltaY * sensitivity }); // Invertir deltaY para control natural
        
        lastTouchPosition.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleLookEnd = (e) => {
        e.preventDefault();
        setIsLooking(false);
    };

    // Manejar multi-touch - evitar conflictos entre controles
    const handleTouchStart = (e, isMovementControl) => {
        e.preventDefault();
        if (isMovementControl) {
            handleMovementStart(e);
        } else {
            handleLookStart(e);
        }
    };

    const handleTouchMove = (e, isMovementControl) => {
        e.preventDefault();
        if (isMovementControl) {
            handleMovementMove(e);
        } else {
            handleLookMove(e);
        }
    };

    const handleTouchEnd = (e, isMovementControl) => {
        e.preventDefault();
        if (isMovementControl) {
            handleMovementEnd(e);
        } else {
            handleLookEnd(e);
        }
    };

    // Solo mostrar en dispositivos móviles
    if (!isMobile() || !isVisible) return null;

    return (
        <div className="fixed inset-0 z-50 pointer-events-none mobile-controls">
            {/* Recomendación de orientación landscape */}
            {!isLandscape && (
                <motion.div
                    className="absolute top-4 left-1/2 transform -translate-x-1/2 pointer-events-auto z-60"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="bg-orange-500/20 backdrop-blur-sm border border-orange-400/30 rounded-lg px-4 py-2 max-w-sm">
                        <p className="text-orange-200 text-sm font-medium text-center">
                            📱 Rotate to landscape for better experience
                        </p>
                    </div>
                </motion.div>
            )}

            {/* Área de controles de movimiento (izquierda) */}
            <motion.div
                className="absolute bottom-8 left-8 pointer-events-auto"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
            >
                <div
                    ref={movementRef}
                    className="relative w-32 h-32 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center select-none mobile-joystick gpu-accelerated"
                    onTouchStart={(e) => handleTouchStart(e, true)}
                    onTouchMove={(e) => handleTouchMove(e, true)}
                    onTouchEnd={(e) => handleTouchEnd(e, true)}
                    style={{ touchAction: 'none' }}
                >
                    {/* Joystick visual */}
                    <motion.div
                        className="w-12 h-12 bg-white/30 rounded-full border border-white/40"
                        animate={{
                            x: movementVector.x * 40,
                            y: movementVector.y * 40,
                        }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                    
                    {/* Indicador de dirección */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white/50 text-xs font-semibold">MOVE</div>
                    </div>
                </div>
            </motion.div>

            {/* Área de controles de cámara (derecha) */}
            <motion.div
                className="absolute bottom-8 right-8 pointer-events-auto"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
            >
                <div
                    ref={lookRef}
                    className="w-32 h-32 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center select-none mobile-joystick gpu-accelerated"
                    onTouchStart={(e) => handleTouchStart(e, false)}
                    onTouchMove={(e) => handleTouchMove(e, false)}
                    onTouchEnd={(e) => handleTouchEnd(e, false)}
                    style={{ touchAction: 'none' }}
                >
                    <div className="text-white/50 text-xs font-semibold text-center">
                        LOOK
                    </div>
                </div>
            </motion.div>

            {/* Controles superiores */}
            <motion.div
                className="absolute top-8 left-1/2 transform -translate-x-1/2 pointer-events-auto flex flex-col items-center space-y-2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
            >
                {/* Botón de volver a la página */}
                <button
                    onClick={() => window.location.href = '/'}
                    className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white/70 text-sm hover:text-white/90 transition-colors flex items-center space-x-2 cursor-pointer"
                >
                    <span>←</span>
                    <span>Back to Home</span>
                </button>
                
                {/* Botón de pantalla completa */}
                <button
                    onClick={toggleFullscreen}
                    className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1 text-white/60 text-xs hover:text-white/80 transition-colors cursor-pointer"
                >
                    📱 Fullscreen
                </button>
            </motion.div>

            {/* Botón de sprint y opciones adicionales */}
            <motion.div
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto flex space-x-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3 }}
            >
                <button
                    className={`w-16 h-16 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center font-semibold text-xs transition-colors cursor-pointer ${
                        isRunning 
                            ? 'bg-white/20 text-white border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                            : 'bg-white/10 text-white/70'
                    }`}
                    onTouchStart={(e) => {
                        e.preventDefault();
                        const newRunning = !isRunning;
                        setIsRunning(newRunning);
                        if (onSprint) onSprint(newRunning);
                    }}
                    style={{ touchAction: 'none' }}
                >
                    {isRunning ? '⚡' : 'RUN'}
                </button>
                
                <button
                    className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white/70 font-semibold text-xl cursor-pointer"
                    onTouchStart={(e) => {
                        e.preventDefault();
                        if (onReset) onReset();
                    }}
                    style={{ touchAction: 'none' }}
                >
                    ↺
                </button>
            </motion.div>
        </div>
    );
};

export default MobileControls;
