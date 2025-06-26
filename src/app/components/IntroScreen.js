"use client";

import React, { useState, useEffect } from 'react';

export default function IntroScreen({ onEnter }) {
    const [isVisible, setIsVisible] = useState(false);
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        // Efecto de aparición gradual
        const timer = setTimeout(() => setIsVisible(true), 100);

        // Generar partículas solo en el cliente para evitar problemas de hidratación
        const particleData = Array.from({ length: 25 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            top: Math.random() * 100,
            opacity: Math.random() * 0.5 + 0.2,
            delay: Math.random() * 3,
            duration: 3 + Math.random() * 2,
            extraDelay: Math.random() * 2
        }));

        setParticles(particleData);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center z-50 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="text-center space-y-8 px-4 md:px-8 max-w-4xl w-full">
                {/* Título principal con efecto de aparición */}
                <div className={`space-y-4 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                        Officina Artis
                    </h1>
                    <h2 className="text-lg md:text-xl lg:text-2xl text-gray-300 font-light tracking-wide">
                        Art experience in 3D
                    </h2>
                </div>

                {/* Descripción con retraso */}
                <div className={`space-y-4 text-gray-400 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <p className="text-lg md:text-xl leading-relaxed">
                        Explore a gallery of 3D art, where each piece is a unique experience waiting to be discovered.
                    </p>
                    <p className="text-base md:text-lg leading-relaxed">
                        Navigate freely through three-dimensional spaces filled with extraordinary works.
                    </p>

                </div>
                
                {/* Botón de entrada con animación */}
                <div className={`pt-8 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <button
                        onClick={onEnter}
                        className="group relative px-8 md:px-12 py-3 md:py-4 bg-white text-black font-semibold text-base md:text-lg rounded-full hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-2xl"
                    >
                        <span className="relative z-10">INGRESAR A LA GALERÍA</span>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    </button>

                    {/* Texto de sugerencia */}
                    <p className="mt-4 text-sm text-gray-600 animate-pulse">
                        Haz clic para comenzar tu viaje
                    </p>
                </div>
            </div>

            {/* Efecto de partículas mejorado - Solo renderizar en el cliente */}
            {particles.length > 0 && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {particles.map((particle) => (
                        <div
                            key={particle.id}
                            className="absolute w-1 h-1 bg-white rounded-full"
                            style={{
                                left: `${particle.left}%`,
                                top: `${particle.top}%`,
                                opacity: particle.opacity,
                                animationDelay: `${particle.delay}s`,
                                animation: `twinkle ${particle.duration}s infinite ${particle.extraDelay}s`
                            }}
                        ></div>
                    ))}
                </div>
            )}

            {/* Gradiente de bordes */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-black to-transparent"></div>
                <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-black to-transparent"></div>
            </div>

            <style jsx>{`
        @keyframes twinkle {
          0%, 100% { 
            opacity: 0.2; 
            transform: scale(1); 
          }
          50% { 
            opacity: 1; 
            transform: scale(1.2); 
          }
        }
      `}</style>
        </div>
    );
}
