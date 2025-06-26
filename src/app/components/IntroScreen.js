"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ArtGallery from './ArtGallery';
import { motion } from 'framer-motion';
import Lenis from 'lenis';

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
                    className="font-mono bg-gray-800/50 backdrop-blur-sm border border-gray-700 px-3 py-1 rounded-md text-white font-semibold text-lg"
                    whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "rgba(147, 51, 234, 0.3)",
                        borderColor: "#8b5cf6",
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

export default function IntroScreen({ onEnter }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        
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
                ease: [0.25, 0.1, 0.25, 1],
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
                ease: [0.25, 0.1, 0.25, 1]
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
            {/* Fondo estrellado */}
            <div 
                className="fixed inset-0 bg-cover bg-center opacity-30 pointer-events-none"
                style={{ backgroundImage: "url('/sky-stars.webp')" }}
            ></div>
            <div className="fixed inset-0 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none"></div>

            <div className="relative z-10 text-white">
                {/* Hero Section */}
                <motion.section 
                    className="min-h-screen flex flex-col items-center justify-center text-center px-4"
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
                                className="text-6xl md:text-8xl font-bold tracking-tighter bg-gradient-to-r from-white via-gray-300 to-purple-300 bg-clip-text text-transparent" 
                                style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
                                variants={itemVariants}
                                whileHover={{ 
                                    scale: 1.05,
                                    filter: "brightness(1.2)",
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
                            A three-dimensional art gallery where each work is an immersive experience waiting to be discovered.
                        </motion.p>
                        <motion.div className="pt-4" variants={itemVariants}>
                            <motion.button
                                onClick={onEnter}
                                className="group relative px-12 py-5 bg-white text-black font-bold text-lg rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-2xl shadow-purple-500/20 overflow-hidden"
                                whileHover={{ 
                                    scale: 1.08, 
                                    boxShadow: '0px 0px 40px rgba(192, 132, 252, 0.8)',
                                    transition: { duration: 0.3 }
                                }}
                                whileTap={{ 
                                    scale: 0.95,
                                    transition: { duration: 0.1 }
                                }}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ 
                                    scale: 1, 
                                    opacity: 1,
                                    transition: { delay: 1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
                                }}
                            >
                                <motion.span 
                                    className="relative z-10"
                                    whileHover={{ y: -2 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    ENTER THE GALLERY
                                </motion.span>
                                <motion.div 
                                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-0"
                                    whileHover={{ opacity: 0.3 }}
                                    transition={{ duration: 0.3 }}
                                ></motion.div>
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-white"
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileTap={{ scale: 1.5, opacity: 0.1 }}
                                    transition={{ duration: 0.4 }}
                                />
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </motion.section>

                {/* About Section */}
                <motion.section 
                    className="py-32 px-4 bg-black/30 backdrop-blur-sm"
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
                                whileHover={{ 
                                    scale: 1.02,
                                    color: "#a855f7",
                                    transition: { duration: 0.3 }
                                }}
                            >
                                Explore without Limits
                            </motion.h2>
                            <motion.p 
                                className="text-gray-300 text-xl leading-relaxed"
                                variants={itemVariants}
                            >
                                Navigate freely through a unique architectural space, designed to highlight the beauty and mystery of each piece of art. Interaction is key.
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
                        </motion.div>
                    </div>
                </motion.section>

                {/* Gallery Section */}
                <ArtGallery />

                {/* Creators Section */}
                <motion.footer 
                    className="py-24 px-4 text-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.8 }}
                    variants={sectionVariants}
                >
                    <p className="text-gray-400 mb-6 text-lg">An experience created by:</p>
                    <div className="flex justify-center items-center space-x-8">
                        <Link href="https://vidalherrerav.com/" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline text-xl font-semibold hover:text-white transition-colors">
                            Valentin Vidal
                        </Link>
                        <span className="text-gray-600 text-xl">&</span>
                        <Link href="https://fransixto.com.ar/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline text-xl font-semibold hover:text-white transition-colors">
                            Fran Sixto
                        </Link>
                    </div>
                </motion.footer>
            </div>
        </div>
    );
}
