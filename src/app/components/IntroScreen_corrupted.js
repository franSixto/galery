"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ArtGallery from './ArtGallery';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaLinkedinIn, FaGlobeAmericas } from 'react-icons/fa';
import { SiLinktree } from 'react-icons/si';

// Artworks con títulos
const artworks = [
    { id: 1, src: '/1.webp', title: 'Nacimiento de un neo espacio' },
    { id: 2, src: '/2.webp', title: 'La hora exacta del destino' },
    { id: 3, src: '/3.webp', title: 'Entre la jungla y el que todo lo ve' },
    { id: 4, src: '/4.webp', title: 'A través de la muerte no puedes estar solo' },
    { id: 5, src: '/5.webp', title: 'No hay fin para esta ilusión' },
    { id: 6, src: '/6.webp', title: 'Dónde comienza la eternidad de la libertad del yo' },
    { id: 7, src: '/7.webp', title: 'Todas mis emociones, un campo de investigación' },
    { id: 8, src: '/8.webp', title: 'La oscuridad teme por su soledad' },
    { id: 9, src: '/9.webp', title: 'Algunos frutos de la soledad' },
    { id: 10, src: '/10.webp', title: 'Desechos espaciales a bordo' },
    { id: 11, src: '/11.webp', title: 'La pesadilla del trastorno' },
    { id: 12, src: '/12.webp', title: 'Sun and Moon (Yin-Yang)' },
];

// Componente para íconos de controles
const ControlIcon = ({ label, keys }) => (
    <motion.div 
        className="flex flex-col items-center space-y-2"
        whileHover={{ y: -5, scale: 1.05 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
    >
        <div className="flex space-x-1">
            {keys.map((key, index) => (
                <motion.span 
                    key={key} 
                    className="font-mono text-white font-semibold text-lg"
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                        backdropFilter: 'blur(15px)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 8px rgba(0,0,0,0.1)'
                    }}
                    whileHover={{ 
                        scale: 1.1,
                        backdropFilter: "blur(25px)",
                        borderColor: "rgba(255, 255, 255, 0.4)",
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3), 0 4px 16px rgba(0,0,0,0.2), 0 0 20px rgba(255,255,255,0.1)',
                        y: -2
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                        opacity: 1, 
                        y: 0,
                        transition: { delay: index * 0.1, duration: 0.3 }
                    }}
                    transition={{ duration: 0.2 }}
                >
                    {key}
                </motion.span>
            ))}
        </div>
        <motion.span 
            className="text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.3 }}
        >
            {label}
        </motion.span>
    </motion.div>
);

// Componente simple de navegación con anchors tradicionales
const NavDots = () => {
    const sections = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'gallery', label: 'Gallery' },
        { id: 'sponsors', label: 'Sponsors' }
    ];

    return (
        <>
            {/* Navegación con dots - Desktop */}
            <motion.div 
                className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 hidden md:flex flex-col space-y-4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
            >
                {sections.map((section) => (
                    <motion.a
                        key={section.id}
                        href={`#${section.id}`}
                        className="group relative w-4 h-4 rounded-full transition-all duration-300 border border-white/40 hover:border-white block"
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                        }}
                        whileHover={{ 
                            scale: 1.1,
                            background: 'rgba(255,255,255,0.3)',
                            backdropFilter: 'blur(15px)',
                            boxShadow: '0 0 20px rgba(255,255,255,0.4)'
                        }}
                        whileTap={{ scale: 0.9 }}
                        aria-label={`Navigate to ${section.label}`}
                    >
                        {/* Tooltip */}
                        <motion.div
                            className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-black/80 text-white px-3 py-1 rounded-md text-sm font-medium opacity-0 pointer-events-none whitespace-nowrap group-hover:opacity-100"
                            style={{
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            {section.label}
                        </motion.div>
                    </motion.a>
                ))}
            </motion.div>

            {/* Navegación mini para Mobile */}
            <motion.div 
                className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 flex md:hidden space-x-2 px-3 py-2 rounded-full"
                style={{
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
            >
                {sections.map((section) => (
                    <motion.a
                        key={section.id}
                        href={`#${section.id}`}
                        className="w-3 h-3 rounded-full border border-white/40 hover:border-white transition-all duration-300 block"
                        style={{
                            background: 'rgba(255,255,255,0.3)',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                            minWidth: '44px',
                            minHeight: '44px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        whileTap={{ scale: 0.8 }}
                        aria-label={`Navigate to ${section.label}`}
                    >
                        <div className="w-3 h-3 rounded-full bg-white/60" />
                    </motion.a>
                ))}
            </motion.div>
        </>
    );
};
    const sections = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'gallery', label: 'Gallery' },
        { id: 'sponsors', label: 'Sponsors' }
    ];

export default function IntroScreen({ onEnter }) {
    const [isVisible, setIsVisible] = useState(false);
    const [isMobileDevice, setIsMobileDevice] = useState(false);
    const [backgroundImages] = useState([
        '/1.webp', '/2.webp', '/3.webp', '/4.webp', '/5.webp', 
        '/6.webp', '/7.webp', '/8.webp', '/9.webp', '/10.webp', '/11.webp', '/12.webp'
    ]);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        
        // Detectar dispositivo móvil
        const checkMobile = () => {
            return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        };
        setIsMobileDevice(checkMobile());
        
        return () => {
            clearTimeout(timer);
        };
    }, []);

    const sectionVariants = {
        hidden: { 
            opacity: 0, 
            y: 60,
            scale: 0.95
        },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            transition: { 
                duration: 1.2, 
                ease: "easeOut",
                staggerChildren: 0.15,
                delayChildren: 0.1
            }
        },
    };

    const itemVariants = {
        hidden: { 
            opacity: 0, 
            y: 30,
            filter: "blur(4px)"
        },
        visible: { 
            opacity: 1, 
            y: 0,
            filter: "blur(0px)",
            transition: { 
                duration: 0.8, 
                ease: "easeOut"
            }
        }
    };

    const floatingVariants = {
        float: {
            y: [-8, 8, -8],
            transition: {
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
            }
        }
    };

    return (
        <div className={`min-h-screen bg-black transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {/* Navegación con dots */}
            <NavDots />
            
            {/* Mosaico de imágenes de la galería como fondo */}
            <div className="fixed inset-0 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 opacity-15 pointer-events-none">
                {backgroundImages.map((img, index) => {
                    // Obtener el título correspondiente del array artworks
                    const artwork = artworks.find(art => art.src === img);
                    const title = artwork ? artwork.title : '';
                    
                    return (
                        <motion.div
                            key={index}
                            className="relative bg-cover bg-center"
                            style={{ backgroundImage: `url('${img}')` }}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ 
                                duration: 1.5, 
                                delay: index * 0.1,
                                ease: "easeOut" 
                            }}
                        >
                            {title && (
                                <>
                                    {/* Overlay sutil para el título */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                    
                                    {/* Título de la obra */}
                                    <motion.div 
                                        className="absolute bottom-0 left-0 right-0 p-1"
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ 
                                            duration: 0.8, 
                                            delay: index * 0.1 + 0.5,
                                            ease: "easeOut" 
                                        }}
                                    >
                                        <p 
                                            className="text-gray-300 text-xs font-light leading-tight text-center"
                                            style={{ 
                                                fontFamily: "'Pixelify Sans', sans-serif",
                                                textShadow: '0 1px 2px rgba(0,0,0,0.8)',
                                                fontSize: 'clamp(0.4rem, 0.6vw, 0.6rem)'
                                            }}
                                        >
                                            {title}
                                        </p>
                                    </motion.div>
                                </>
                            )}
                        </motion.div>
                    );
                })}
            </div>
            <div className="fixed inset-0 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none"></div>

            <div className="relative z-10 text-white">
                {/* Hero Section */}
                <motion.section 
                    id="home"
                    className="min-h-screen flex flex-col items-center justify-center text-center px-4"
                    style={{ scrollMarginTop: '2rem' }}
                    initial="hidden"
                    animate="visible"
                    variants={sectionVariants}
                >
                    <motion.div className="space-y-10" variants={itemVariants}>
                        <motion.div
                            variants={floatingVariants}
                            animate="float"
                        >
                            <motion.h1 
                                className="text-6xl md:text-8xl font-bold tracking-tighter text-white" 
                                style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
                                variants={itemVariants}
                                whileHover={{ 
                                    scale: 1.05,
                                    textShadow: "0 0 30px rgba(255,255,255,0.8), 0 0 60px rgba(255,255,255,0.4)",
                                    filter: "drop-shadow(0 0 20px rgba(255,255,255,0.3))",
                                    transition: { duration: 0.3 }
                                }}
                            >
                                Officina Artis
                            </motion.h1>
                        </motion.div>
                        <motion.p 
                            className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed"
                            variants={itemVariants}
                        >
                            A three-dimensional art gallery where each work is an immersive experience waiting to be discovered.<br/> 
                            <span className='text-sm'>{isMobileDevice ? " Optimized for touch controls." : " Navigate with keyboard and mouse."}</span>
                        </motion.p>
                        <motion.div className="pt-8" variants={itemVariants}>
                            <motion.button
                                onClick={onEnter}
                                className="group relative px-16 py-6 font-black text-xl rounded-full transition-all duration-500 focus:outline-none overflow-hidden cursor-pointer"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05), rgba(0,0,0,0.1))',
                                    backdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    boxShadow: `
                                        0 8px 32px rgba(0,0,0,0.3),
                                        0 0 20px rgba(255,255,255,0.1),
                                        inset 0 1px 0 rgba(255,255,255,0.2),
                                        inset 0 -1px 0 rgba(0,0,0,0.1)
                                    `
                                }}
                                whileHover={{ 
                                    scale: 1.1,
                                    backdropFilter: 'blur(30px)',
                                    boxShadow: `
                                        0 12px 48px rgba(0,0,0,0.4),
                                        0 0 40px rgba(255,255,255,0.2),
                                        0 0 0 1px rgba(255,255,255,0.3),
                                        inset 0 2px 0 rgba(255,255,255,0.3),
                                        inset 0 -2px 0 rgba(0,0,0,0.2)
                                    `,
                                    transition: { duration: 0.3 }
                                }}
                                whileTap={{ 
                                    scale: 0.95,
                                    transition: { duration: 0.1 }
                                }}
                                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                                animate={{ 
                                    scale: 1, 
                                    opacity: 1,
                                    y: 0,
                                    transition: { 
                                        delay: 1.2, 
                                        duration: 0.8, 
                                        ease: "easeOut",
                                        type: "spring",
                                        stiffness: 100
                                    }
                                }}
                            >
                                {/* Flash de iluminación sutil */}
                                <motion.div 
                                    className="absolute inset-0 rounded-full"
                                    style={{
                                        background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, transparent 80%)'
                                    }}
                                    animate={{
                                        opacity: [0, 0.6, 0],
                                        scale: [0.8, 1.1, 0.8],
                                    }}
                                    transition={{
                                        duration: 4.5,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                />

                                {/* Efecto de borde brillante */}
                                <motion.div
                                    className="absolute inset-0 rounded-full"
                                    style={{
                                        background: 'transparent',
                                        border: '2px solid transparent',
                                        backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.4), transparent, rgba(255,255,255,0.4))',
                                        backgroundOrigin: 'border-box',
                                        backgroundClip: 'border-box',
                                    }}
                                    animate={{
                                        opacity: [0.3, 1, 0.3],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                />

                                {/* Destello lateral suavizado */}
                                <motion.div
                                    className="absolute top-0 left-0 w-full h-full rounded-full overflow-hidden"
                                    style={{
                                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                                        filter: 'blur(8px)',
                                    }}
                                    animate={{
                                        x: ['-100%', '100%'],
                                        opacity: [0, 0.8, 0],
                                    }}
                                    transition={{
                                        duration: 3.5,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        repeatDelay: 3
                                    }}
                                />

                                {/* Ondas de iluminación desde el centro */}
                                <motion.div 
                                    className="absolute inset-0 rounded-full border border-white/30"
                                    animate={{
                                        scale: [1, 1.3, 1],
                                        opacity: [0.8, 0, 0.8],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeOut"
                                    }}
                                />

                                {/* Texto principal con efectos */}
                                <motion.span 
                                    className="relative z-20 text-white font-black"
                                    style={{
                                        fontFamily: "'Pixelify Sans', sans-serif"
                                    }}
                                    whileHover={{ 
                                        y: -3
                                    }}
                                    transition={{ duration: 0.2 }}
                                >
                                    ENTER THE 3D GALLERY
                                </motion.span>

                                {/* Gradiente hover overlay */}
                                <motion.div 
                                    className="absolute inset-0 rounded-full opacity-0"
                                    style={{
                                        background: 'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05), rgba(0,0,0,0.1))'
                                    }}
                                    whileHover={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                />

                                {/* Efecto de click/ripple */}
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-white"
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileTap={{ 
                                        scale: 1.8, 
                                        opacity: [0, 0.3, 0],
                                        transition: { duration: 0.6 }
                                    }}
                                />
                            </motion.button>

                            {/* Texto descriptivo animado debajo del botón */}
                            <motion.p
                                className="mt-6 text-gray-300 text-sm font-medium"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ 
                                    opacity: 1, 
                                    y: 0,
                                    transition: { delay: 1.8, duration: 0.5 }
                                }}
                            >
                                🎨 Immerse yourself in interactive 3D art • Click to begin your journey
                            </motion.p>
                        </motion.div>
                    </motion.div>
                </motion.section>

                {/* About Section */}
                <motion.section 
                    id="about"
                    className="py-32 px-4 relative overflow-hidden bg-black"
                    style={{ scrollMarginTop: '2rem' }}
                >
                    {/* Fondo de imágenes de la galería - sin animación */}
                    <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-4 opacity-10">
                        {backgroundImages.slice(0, 8).map((img, index) => (
                            <div
                                key={index}
                                className="bg-cover bg-center"
                                style={{ backgroundImage: `url('${img}')` }}
                            />
                        ))}
                    </div>
                    <div className="absolute inset-0 bg-black/80" />
                    
                    {/* Contenido animado */}
                    <motion.div
                        className="relative z-10"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={sectionVariants}
                    >
                        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
                            <motion.div className="space-y-6" variants={itemVariants}>
                            <motion.h2 
                                className="text-5xl font-bold" 
                                style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
                                variants={itemVariants}
                            >
                                Explore without Limits
                            </motion.h2>
                            <motion.p 
                                className="text-gray-300 text-xl leading-relaxed"
                                variants={itemVariants}
                            >
                                Navigate freely through a unique architectural space, designed to highlight the beauty and mystery of each piece of art. 
                                {isMobileDevice 
                                    ? "Touch controls make exploration intuitive and immersive on any device." 
                                    : "Keyboard and mouse controls provide precise navigation and interaction."
                                }
                            </motion.p>
                        </motion.div>
                        <motion.div 
                            className="p-10 bg-gray-900/50 border border-gray-800 rounded-xl shadow-lg backdrop-blur-sm"
                            variants={itemVariants}
                            whileHover={{ 
                                scale: 1.02,
                                borderColor: "#6366f1",
                                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                                transition: { duration: 0.3 }
                            }}
                        >
                            <motion.h3 
                                className="text-3xl font-bold mb-6 text-center"
                                variants={itemVariants}
                            >
                                Controls
                            </motion.h3>
                            
                            {/* Controles para desktop */}
                            {!isMobileDevice && (
                                <motion.div 
                                    className="grid grid-cols-2 gap-x-8 gap-y-10"
                                    variants={sectionVariants}
                                >
                                    <motion.div variants={itemVariants}>
                                        <ControlIcon label="Movement" keys={['W', 'A', 'S', 'D']} />
                                    </motion.div>
                                    <motion.div variants={itemVariants}>
                                        <ControlIcon label="Look" keys={['MOUSE']} />
                                    </motion.div>
                                    <motion.div variants={itemVariants}>
                                        <ControlIcon label="Run" keys={['SHIFT']} />
                                    </motion.div>
                                    <motion.div variants={itemVariants}>
                                        <ControlIcon label="Release Cursor" keys={['ESC']} />
                                    </motion.div>
                                </motion.div>
                            )}

                            {/* Controles para móviles */}
                            {isMobileDevice && (
                                <motion.div 
                                    className="space-y-6"
                                    variants={sectionVariants}
                                >
                                    <motion.div 
                                        className="text-center space-y-4"
                                        variants={itemVariants}
                                    >
                                        <div className="flex justify-center space-x-8">
                                            <div className="flex flex-col items-center space-y-2">
                                                <motion.div 
                                                    className="w-16 h-16 bg-white/10 border border-white/30 rounded-full flex items-center justify-center"
                                                    whileHover={{ scale: 1.1, borderColor: "#dc2626" }}
                                                >
                                                    <span className="text-2xl">👆</span>
                                                </motion.div>
                                                <span className="text-gray-400 text-sm">Left Joystick</span>
                                                <span className="text-white text-xs">Movement</span>
                                            </div>
                                            <div className="flex flex-col items-center space-y-2">
                                                <motion.div 
                                                    className="w-16 h-16 bg-white/10 border border-white/30 rounded-full flex items-center justify-center"
                                                    whileHover={{ scale: 1.1, borderColor: "#1e3a8a" }}
                                                >
                                                    <span className="text-2xl">👀</span>
                                                </motion.div>
                                                <span className="text-gray-400 text-sm">Right Area</span>
                                                <span className="text-white text-xs">Look Around</span>
                                            </div>
                                        </div>
                                        <motion.p 
                                            className="text-gray-300 text-sm max-w-md mx-auto"
                                            variants={itemVariants}
                                        >
                                            Use the left joystick to move and touch the right side to look around. 
                                            Touch controls will appear automatically when you enter the gallery.
                                        </motion.p>
                                    </motion.div>
                                </motion.div>
                            )}
                        </motion.div>
                        </div>
                    </motion.div>
                </motion.section>

                {/* Gallery Section */}
                <motion.section 
                    id="gallery"
                    className="min-h-screen bg-black"
                    style={{ scrollMarginTop: '2rem' }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={sectionVariants}
                >
                    <ArtGallery />
                </motion.section>

                {/* Sponsors Section */}
                <motion.section 
                    id="sponsors"
                    className="py-32 px-4 relative overflow-hidden bg-black"
                    style={{ scrollMarginTop: '2rem' }}
                >
                    {/* Fondo de imágenes de la galería - sin animación */}
                    <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-4 opacity-5">
                        {backgroundImages.slice(3, 11).map((img, index) => (
                            <div
                                key={index}
                                className="bg-cover bg-center"
                                style={{ backgroundImage: `url('${img}')` }}
                            />
                        ))}
                    </div>
                    <div className="absolute inset-0 bg-black/85" />
                    
                    {/* Elementos decorativos de partículas sutiles - sin animación */}
                    <div
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: "radial-gradient(circle, rgba(251, 191, 36, 0.3) 1px, transparent 1px)",
                            backgroundSize: "60px 60px"
                        }}
                    />
                    
                    {/* Contenido animado */}
                    <motion.div
                        className="max-w-6xl mx-auto relative z-10"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={sectionVariants}
                    >
                        <motion.div 
                            className="text-center mb-16"
                            variants={itemVariants}
                        >
                            <motion.div
                                className="inline-flex items-center space-x-2 backdrop-blur-md border border-white/20 rounded-full px-6 py-2 mb-8"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 4px 16px rgba(0,0,0,0.1)'
                                }}
                                whileHover={{ 
                                    scale: 1.05, 
                                    borderColor: "rgba(255,255,255,0.4)",
                                    backdropFilter: "blur(20px)",
                                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 32px rgba(0,0,0,0.2)'
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                <motion.span 
                                    className="text-white text-2xl"
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    💎
                                </motion.span>
                                <span className="text-white font-semibold">Partnership Opportunity</span>
                            </motion.div>
                            
                            <motion.h2 
                                className="text-5xl md:text-6xl font-bold text-white mb-6" 
                                style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
                                variants={itemVariants}
                            >
                                Become a Sponsor
                            </motion.h2>
                            
                            <motion.p 
                                className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
                                variants={itemVariants}
                            >
                                Join us in revolutionizing digital art experiences. Support cutting-edge technology that merges art, architecture, and immersive web experiences.
                            </motion.p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8 mb-16">
                            <motion.div 
                                className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                                variants={itemVariants}
                                whileHover={{ 
                                    scale: 1.05,
                                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                                    borderColor: "rgba(251, 191, 36, 0.5)",
                                    y: -10
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                <motion.div 
                                    className="text-4xl mb-4"
                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    🚀
                                </motion.div>
                                <h3 className="text-xl font-bold text-white mb-2">Innovation</h3>
                                <p className="text-gray-400">Next-generation 3D web experiences</p>
                            </motion.div>

                            <motion.div 
                                className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                                variants={itemVariants}                            whileHover={{ 
                                scale: 1.05,
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderColor: "rgba(212, 175, 55, 0.5)",
                                y: -10
                            }}
                                transition={{ duration: 0.3 }}
                            >
                                <motion.div 
                                    className="text-4xl mb-4"
                                    whileHover={{ scale: 1.2, rotate: -360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    🎨
                                </motion.div>
                                <h3 className="text-xl font-bold text-white mb-2">Art & Culture</h3>
                                <p className="text-gray-400">Supporting digital art communities</p>
                            </motion.div>

                            <motion.div 
                                className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                                variants={itemVariants}
                                whileHover={{ 
                                    scale: 1.05,
                                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                                    borderColor: "rgba(34, 197, 94, 0.5)",
                                    y: -10
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                <motion.div 
                                    className="text-4xl mb-4"
                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    🌐
                                </motion.div>
                                <h3 className="text-xl font-bold text-white mb-2">Global Reach</h3>
                                <p className="text-gray-400">Worldwide audience and exposure</p>
                            </motion.div>
                        </div>

                        <motion.div 
                            className="text-center"
                            variants={itemVariants}
                        >
                            <motion.p 
                                className="text-lg text-gray-300 mb-8"
                                variants={itemVariants}
                            >
                                Ready to be part of the future of digital art galleries?
                            </motion.p>
                            
                            <motion.p 
                                className="text-sm text-gray-500 mt-8"
                                variants={itemVariants}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 1, duration: 0.5 }}
                            >
                                Partnership opportunities • Brand visibility • Technical collaboration
                            </motion.p>
                        </motion.div>
                    </motion.div>
                {/* Creators Section */}
                                    <motion.div 
                                        className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10"
                                        variants={itemVariants}
                                        whileHover={{ 
                                            scale: 1.02,
                                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                                            borderColor: "rgba(255, 255, 255, 0.2)"
                                        }}
                                    >
                                        <h4 className="text-xl font-bold text-white mb-2">Valentín Vidal Herrera</h4>
                                        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                            Digital artist and creative visionary. Creates immersive artworks that explore the boundaries between reality and imagination.
                                        </p>
                                        <div className="flex justify-center space-x-3">
                                            <motion.a
                                                href="https://www.instagram.com/vidalherrerav"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                whileTap={{ scale: 0.9 }}
                                                title="Instagram"
                                            >
                                                <FaInstagram size={18} />
                                            </motion.a>
                                            <motion.a
                                                href="https://x.com/vidalherrerav"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                whileTap={{ scale: 0.9 }}
                                                title="X (Twitter)"
                                            >
                                                <FaTwitter size={18} />
                                            </motion.a>
                                            <motion.a
                                                href="https://linktr.ee/vidalherrera"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                whileTap={{ scale: 0.9 }}
                                                title="Linktree"
                                            >
                                                <SiLinktree size={18} />
                                            </motion.a>
                                        </div>
                                    </motion.div>

                                    {/* Fran */}
                                    <motion.div 
                                        className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10"
                                        variants={itemVariants}
                                        whileHover={{ 
                                            scale: 1.02,
                                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                                            borderColor: "rgba(255, 255, 255, 0.2)"
                                        }}
                                    >
                                        <h4 className="text-xl font-bold text-white mb-2">Francisco Sixto</h4>
                                        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                            Full-stack developer and project architect. Conceived and developed this immersive 3D gallery experience, selecting Valentín's extraordinary artworks to create a unique digital art space.
                                        </p>
                                        <div className="flex justify-center space-x-3">
                                            <motion.a
                                                href="https://www.linkedin.com/in/sixtofrancisco/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                whileTap={{ scale: 0.9 }}
                                                title="LinkedIn"
                                            >
                                                <FaLinkedinIn size={18} />
                                            </motion.a>
                                            <motion.a
                                                href="https://fransixto.com.ar/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                whileTap={{ scale: 0.9 }}
                                                title="Website"
                                            >
                                                �
                                            </motion.a>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                            
                            <motion.p 
                                className="text-sm text-gray-500 mt-8"
                                variants={itemVariants}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 1, duration: 0.5 }}
                            >
                                Partnership opportunities • Brand visibility • Technical collaboration
                            </motion.p>
                        </motion.div>
                    </motion.div>
                </motion.section>

                {/* Creators Section */}
                <motion.footer 
                    className="py-24 px-4 text-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.8 }}
                    variants={sectionVariants}
                >
                    <p className="text-gray-400 mb-8 text-lg">An experience created by:</p>
                    <div className="flex flex-col lg:flex-row justify-center items-center space-y-8 lg:space-y-0 lg:space-x-16">
                        {/* Valentín Vidal Herrera */}
                        <div className="flex flex-col items-center space-y-3">
                            <Link href="https://vidalherrerav.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:underline text-xl font-semibold hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                                Valentín Vidal Herrera
                            </Link>
                            <p className="text-gray-500 text-sm max-w-xs text-center">Digital Artist</p>
                            <div className="flex space-x-2">
                                <motion.a
                                    href="https://www.instagram.com/vidalherrerav"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-8 h-8 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300 text-sm"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Instagram"
                                >
                                    <FaInstagram size={14} />
                                </motion.a>
                                <motion.a
                                    href="https://x.com/vidalherrerav"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-8 h-8 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300 text-sm"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="X (Twitter)"
                                >
                                    <FaTwitter size={14} />
                                </motion.a>
                                <motion.a
                                    href="https://linktr.ee/vidalherrera"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-8 h-8 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300 text-sm"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Linktree"
                                >
                                    <SiLinktree size={14} />
                                </motion.a>
                            </div>
                        </div>
                        
                        <span className="text-gray-600 text-xl hidden lg:block">&</span>
                        <span className="text-gray-600 text-xl lg:hidden">and</span>
                        
                        {/* Fran Sixto */}
                        <div className="flex flex-col items-center space-y-3">
                            <Link href="https://fransixto.com.ar/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:underline text-xl font-semibold hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                                Francisco Sixto
                            </Link>
                            <p className="text-gray-500 text-sm max-w-xs text-center">Project Architect & Developer</p>
                            <div className="flex space-x-2">
                                <motion.a
                                    href="https://www.linkedin.com/in/sixtofrancisco/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-8 h-8 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300 text-sm"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="LinkedIn"
                                >
                                    <FaLinkedinIn size={14} />
                                </motion.a>
                                <motion.a
                                    href="https://fransixto.com.ar/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-8 h-8 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300 text-sm"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Website"
                                >
                                    <FaGlobeAmericas size={14} />
                                </motion.a>
                            </div>
                        </div>
                    </div>
                </motion.footer>
                
                {/* Traditional Footer */}
                <footer className="py-6 px-4 bg-black/50 backdrop-blur-sm border-t border-white/10">
                    <div className="text-center">
                        <p className="text-gray-400 text-sm">
                            © 2025 Officina Artis. All rights reserved.
                        </p>
                    </div>
                </footer>
            </div>
        </div>
    );
}
